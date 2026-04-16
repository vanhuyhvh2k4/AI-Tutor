import { MaterialCommunityIcons } from "@expo/vector-icons";
import { requireOptionalNativeModule } from "expo";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { roleplayChat } from "@/src/data/app-data";

const CHAT_API_URL = "http://13.250.172.121:8080/api/v1/chat";
const CHAT_API_KEY = "0293ce656c203360c35224d430f8364d9040fe73a2fd28f36c2fa94810630144";

type ChatRole = "user" | "assistant";

type SpeechRecognitionResult = {
  transcript?: string;
};

type SpeechRecognitionEventMap = {
  start: () => void;
  end: () => void;
  result: (event: { results?: SpeechRecognitionResult[]; isFinal?: boolean }) => void;
  error: (event: { message?: string }) => void;
};

type SpeechRecognitionSubscription = {
  remove: () => void;
};

type OptionalSpeechRecognitionModule = {
  addListener: <T extends keyof SpeechRecognitionEventMap>(
    eventName: T,
    listener: SpeechRecognitionEventMap[T],
  ) => SpeechRecognitionSubscription;
  abort: () => void;
  stop: () => void;
  start: (options: {
    lang: string;
    interimResults: boolean;
    continuous: boolean;
    maxAlternatives: number;
  }) => void;
  requestPermissionsAsync: () => Promise<{ granted: boolean }>;
};

type SourceItem = {
  title: string;
  url: string;
  provider?: string;
};

type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
  label: string;
  note?: string;
};

type ChatApiResponse = {
  reply?: string;
  route?: string;
  safety?: {
    status?: string;
    reason?: string;
    blocked_stage?: string;
  };
  sources?: SourceItem[];
  history?: {
    role?: ChatRole;
    content?: string;
  }[];
};

const speechRecognitionModule = requireOptionalNativeModule(
  "ExpoSpeechRecognition",
) as OptionalSpeechRecognitionModule | null;

export default function RoleplayChatScreen() {
  const router = useRouter();
  const scrollViewRef = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "assistant-initial",
      role: "assistant",
      label: roleplayChat.assistantLabel,
      text: roleplayChat.assistantText,
      note: roleplayChat.assistantNote,
    },
  ]);

  const quickReplies = roleplayChat.quickReplies.filter((item) => item !== "Hint");

  useEffect(() => {
    if (!speechRecognitionModule) {
      return;
    }

    const startSubscription = speechRecognitionModule.addListener("start", () => {
      setIsListening(true);
      setVoiceStatus("Listening...");
    });

    const endSubscription = speechRecognitionModule.addListener("end", () => {
      setIsListening(false);
      setVoiceStatus(null);
    });

    const resultSubscription = speechRecognitionModule.addListener("result", (event) => {
      const transcript = event.results?.[0]?.transcript?.trim();

      if (transcript) {
        setInput(transcript);
        setVoiceStatus(event.isFinal ? "Voice input ready." : "Listening...");
      }
    });

    const errorSubscription = speechRecognitionModule.addListener("error", (event) => {
      setIsListening(false);
      setVoiceStatus(event.message || "Speech recognition failed.");
    });

    return () => {
      startSubscription.remove();
      endSubscription.remove();
      resultSubscription.remove();
      errorSubscription.remove();
      speechRecognitionModule.abort();
    };
  }, []);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    });
  };

  const toggleVoiceInput = async () => {
    if (!speechRecognitionModule) {
      setVoiceStatus("Voice input requires a development build. Expo Go does not include this module.");
      return;
    }

    if (isListening) {
      speechRecognitionModule.stop();
      return;
    }

    try {
      const permissions = await speechRecognitionModule.requestPermissionsAsync();

      if (!permissions.granted) {
        setVoiceStatus("Microphone permission was denied.");
        return;
      }

      setVoiceStatus("Starting microphone...");
      speechRecognitionModule.start({
        lang: "en-US",
        interimResults: true,
        continuous: false,
        maxAlternatives: 1,
      });
    } catch (error) {
      setIsListening(false);
      setVoiceStatus(
        error instanceof Error ? error.message : "Unable to start voice recognition.",
      );
    }
  };

  const sendMessage = async (rawMessage?: string) => {
    const nextMessage = (rawMessage ?? input).trim();

    if (!nextMessage || isSending) {
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      label: roleplayChat.userLabel,
      text: nextMessage,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsSending(true);
    scrollToBottom();

    try {
      const historyPayload = messages.map((message) => ({
        role: message.role,
        content: message.text,
      }));

      const response = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": CHAT_API_KEY,
        },
        body: JSON.stringify({
          message: nextMessage,
          history: historyPayload,
        }),
      });

      const payload = (await response.json()) as ChatApiResponse;
      const assistantReply =
        payload?.reply?.trim() ||
        `Request failed${response.status ? ` (${response.status})` : ""}.`;

      if (!response.ok) {
        throw new Error(assistantReply);
      }

      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          label: roleplayChat.assistantLabel,
          text: assistantReply,
        },
      ]);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to connect to the chat API.";

      setMessages((current) => [
        ...current,
        {
          id: `assistant-error-${Date.now()}`,
          role: "assistant",
          label: roleplayChat.assistantLabel,
          text: `Connection error: ${message}`,
        },
      ]);
    } finally {
      setIsSending(false);
      scrollToBottom();
    }
  };

  const keyboardOffset = insets.top + 12;

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-canvas">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={keyboardOffset}
        className="flex-1"
      >
        <View className="border-b border-brand-900/5 bg-white/90 px-6 pb-4 pt-4">
          <View className="flex-row items-center justify-between">
            <Pressable onPress={() => router.back()}>
              <MaterialCommunityIcons name="close" size={24} color="#0E8D4B" />
            </Pressable>
            <Text className="text-[18px] font-semibold text-ink">{roleplayChat.title}</Text>
            <View className="flex-row items-center gap-2">
              <MaterialCommunityIcons name="lan-connect" size={18} color="#0E8D4B" />
              <Text className="text-[14px] font-bold text-[#0E8D4B]">13.250.172.121</Text>
              <View className="ml-2 h-10 w-10 items-center justify-center rounded-full bg-brand-900">
                <MaterialCommunityIcons name="account" size={18} color="#FFFFFF" />
              </View>
            </View>
          </View>
        </View>

        <ScrollView
          ref={scrollViewRef}
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 20 }}
          keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={scrollToBottom}
        >
          <View className="rounded-[28px] bg-white/95 px-5 py-5">
            <View className="flex-row items-start justify-between">
              <View className="flex-row gap-4">
                <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#10A63D]">
                  <MaterialCommunityIcons name="silverware-fork-knife" size={24} color="#FFFFFF" />
                </View>
                <View>
                  <Text className="text-[11px] font-bold tracking-[1.5px] text-[#1B8A4E]">
                    CURRENT SCENARIO
                  </Text>
                  <Text className="mt-1 text-[20px] font-extrabold leading-7 text-ink">
                    {roleplayChat.scenario}
                  </Text>
                </View>
              </View>
              <View className="rounded-full bg-[#A9C5AF] px-4 py-2">
                <Text className="text-[12px] font-bold text-muted">{roleplayChat.accent}</Text>
              </View>
            </View>
          </View>

          {messages.map((message, index) => {
            const isAssistant = message.role === "assistant";

            return (
              <View key={message.id} className={index === 0 ? "mt-10" : "mt-8"}>
                <Text
                  className={
                    isAssistant
                      ? "text-[10px] font-bold tracking-[1.5px] text-muted"
                      : "self-end text-[10px] font-bold tracking-[1.5px] text-[#1B8A4E]"
                  }
                >
                  {message.label}
                </Text>

                <View
                  className={
                    isAssistant
                      ? "mt-3 self-start rounded-[26px] bg-white/95 px-5 py-5"
                      : "mt-3 self-end rounded-[26px] bg-[#10A63D] px-5 py-5"
                  }
                >
                  <Text
                    className={
                      isAssistant
                        ? "text-[15px] leading-8 text-ink"
                        : "text-[15px] leading-8 text-white"
                    }
                  >
                    {message.text}
                  </Text>

                  {isAssistant && message.note ? (
                    <View className="mt-4 self-start rounded-full bg-[#DDEEE3] px-4 py-2">
                      <Text className="text-[12px] font-medium text-muted">{message.note}</Text>
                    </View>
                  ) : null}
                </View>
              </View>
            );
          })}

          {isSending ? (
            <View className="mt-8">
              <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">
                {roleplayChat.assistantLabel}
              </Text>
              <View className="mt-3 self-start rounded-[22px] bg-white/95 px-5 py-4">
                <View className="flex-row items-center gap-3">
                  <ActivityIndicator size="small" color="#84A391" />
                  <Text className="text-[13px] italic text-muted">Typing...</Text>
                </View>
              </View>
            </View>
          ) : null}

          <View className="mt-8 flex-row flex-wrap gap-3">
            {quickReplies.map((reply) => (
              <Pressable
                key={reply}
                onPress={() => sendMessage(reply.replace(/"/g, ""))}
                className="rounded-full bg-[#EEF4F0] px-4 py-3"
              >
                <Text className="text-[13px] font-medium text-muted">{reply}</Text>
              </Pressable>
            ))}
            <Pressable
              onPress={() => sendMessage("Give me one short hint to continue this roleplay in English.")}
              className="rounded-full bg-[#DFFAE7] px-4 py-3"
            >
              <Text className="text-[13px] font-bold text-[#1B8A4E]">Hint</Text>
            </Pressable>
          </View>
        </ScrollView>

        <View className="border-t border-brand-900/5 bg-white/90 px-6 pt-4" style={{ paddingBottom: insets.bottom + 12 }}>
          <View className="flex-row items-end gap-4 rounded-[28px] bg-white/95 px-4 py-4">
            <View className="flex-1 rounded-[24px] border border-[#EEF4F0] px-4 py-3">
              <TextInput
                value={input}
                onChangeText={setInput}
                placeholder="Type your response..."
                placeholderTextColor="#9AA8A1"
                multiline
                editable={!isSending}
                className="text-[15px] leading-6 text-ink"
              />
              {voiceStatus ? (
                <Text className="mt-2 text-[12px] font-medium text-[#1B8A4E]">{voiceStatus}</Text>
              ) : null}
            </View>
            <Pressable
              onPress={toggleVoiceInput}
              disabled={isSending}
              className={`h-14 w-14 items-center justify-center rounded-full ${
                isListening ? "bg-[#065F46]" : speechRecognitionModule ? "bg-[#DFFAE7]" : "bg-[#EEF4F0]"
              }`}
            >
              <MaterialCommunityIcons
                name={isListening ? "microphone-off" : "microphone"}
                size={22}
                color={isListening ? "#FFFFFF" : speechRecognitionModule ? "#0E8D4B" : "#9AA8A1"}
              />
            </Pressable>
            <Pressable
              onPress={() => sendMessage()}
              disabled={isSending || !input.trim()}
              className={`h-14 w-14 items-center justify-center rounded-full ${
                isSending || !input.trim() ? "bg-[#A9C5AF]" : "bg-[#10A63D]"
              }`}
            >
              <MaterialCommunityIcons
                name={isSending ? "timer-sand" : "send"}
                size={22}
                color="#FFFFFF"
              />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
