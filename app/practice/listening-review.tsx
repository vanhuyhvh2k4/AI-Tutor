import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { listeningReview } from "@/src/data/app-data";

export default function ListeningReviewScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
      contentClassName="items-center"
    >
      <View className="mt-6 h-24 w-24 items-center justify-center rounded-full bg-[#CFF6DA]">
        <MaterialCommunityIcons name="check" size={42} color="#0E8D4B" />
      </View>

      <Text className="mt-8 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {listeningReview.title}
      </Text>
      <Text className="mt-2 text-center text-[16px] text-muted">{listeningReview.subtitle}</Text>

      <View
        className="mt-8 w-full rounded-[30px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="flex-row items-center justify-between">
          <Text className="text-[11px] font-bold tracking-[2px] text-[#198A52]">TRANSCRIPT</Text>
          <View className="rounded-full bg-[#A9C5AF] px-4 py-2">
            <Text className="text-[10px] font-bold tracking-[1.5px] text-[#446857]">CORRECT</Text>
          </View>
        </View>
        <Text className="mt-4 text-[20px] font-semibold leading-9 text-ink">
          {listeningReview.transcript}
        </Text>
        <View className="mt-6 h-px bg-[#E5ECE8]" />
        <Text className="mt-6 text-[11px] font-bold tracking-[2px] text-muted">TRANSLATION</Text>
        <Text className="mt-3 text-[16px] text-muted">{listeningReview.translation}</Text>
      </View>

      <View className="mt-6 w-full rounded-[26px] bg-[#EEF4F0] px-5 py-5">
        <View className="flex-row items-center gap-3">
          <View className="h-11 w-11 items-center justify-center rounded-full bg-[#DFFAE7]">
            <MaterialCommunityIcons name="lightbulb-on-outline" size={20} color="#4D8E64" />
          </View>
          <Text className="text-[16px] font-bold text-ink">Grammar Note</Text>
        </View>
        <Text className="mt-3 text-[14px] leading-7 text-muted">
          Tip: <Text className="font-bold text-[#18A24D]">beautiful</Text> is a common adjective.
        </Text>
      </View>

      <View className="mt-6 self-start rounded-full bg-[#D8EEE0] px-4 py-3">
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons name="volume-high" size={16} color="#067647" />
          <Text className="text-[14px] font-medium text-muted">{listeningReview.phonetic}</Text>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/speaking-intro")}
        className="mt-6 w-full flex-row items-center justify-center gap-2 rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-[16px] font-bold text-white">Keep Practicing</Text>
        <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
