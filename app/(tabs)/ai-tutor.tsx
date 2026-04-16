import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { aiTutorActions } from "@/src/data/app-data";

export default function AiTutorScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="ai"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
      contentClassName="items-center"
    >
      <View className="mt-8 h-24 w-24 items-center justify-center rounded-[28px] bg-[#E6F5EA]">
        <MaterialCommunityIcons name="head-question-outline" size={42} color="#067647" />
      </View>
      <Text className="mt-8 text-[30px] font-extrabold tracking-[-1px] text-ink">AI Tutor</Text>
      <Text className="mt-4 max-w-[300px] text-center text-[16px] leading-8 text-muted">
        Welcome back. Ready to continue{"\n"}your language journey today?
      </Text>

      <View className="mt-8 w-full gap-5">
        {aiTutorActions.map((action, index) => {
          const featured = index === 0;
          return (
            <Pressable
              key={action.id}
              onPress={() => router.push(action.route)}
              className={`rounded-[28px] px-5 py-5 ${featured ? "bg-[#10A63D]" : "bg-white/95"}`}
              style={{
                shadowColor: featured ? "#0E8D4B" : "#064E3B",
                shadowOpacity: featured ? 0.16 : 0.08,
                shadowRadius: 18,
                shadowOffset: { width: 0, height: 12 },
                elevation: 4,
              }}
            >
              <View className="flex-row items-start justify-between">
                <MaterialCommunityIcons
                  name={action.icon}
                  size={24}
                  color={featured ? "#FFFFFF" : "#60716A"}
                />
                {action.badge ? (
                  <View className={`rounded-full px-4 py-2 ${featured ? "bg-white/12" : "bg-[#EEF4F0]"}`}>
                    <Text className={`text-[10px] font-bold tracking-[1.5px] ${featured ? "text-white/70" : "text-muted"}`}>
                      {action.badge}
                    </Text>
                  </View>
                ) : null}
              </View>
              <Text className={`mt-6 text-[18px] font-bold ${featured ? "text-white" : "text-ink"}`}>
                {action.title}
              </Text>
              <Text className={`mt-1 text-[12px] ${featured ? "text-white/80" : "text-muted"}`}>
                {action.subtitle}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View className="mt-8 rounded-full bg-[#DDEEE3] px-5 py-3">
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons name="lightbulb-on-outline" size={14} color="#60716A" />
          <Text className="text-[11px] font-semibold text-muted">
            Try saying: &quot;Hello, how are you?&quot;
          </Text>
        </View>
      </View>
    </FlowScreen>
  );
}
