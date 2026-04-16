import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { shadowingMode } from "@/src/data/app-data";

export default function ShadowingModeScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title={shadowingMode.title}
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
        />
      }
    >
      <Text className="mt-12 text-[36px] font-extrabold leading-[46px] tracking-[-1px] text-ink">
        I study English{"\n"}
        <Text className="text-[#0E8D4B]">every morning.</Text>
      </Text>
      <Text className="mt-5 text-[18px] italic text-muted">{shadowingMode.translation}</Text>

      <View className="mt-16 flex-row items-center gap-5 self-center">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-[#EEF4F0]">
          <MaterialCommunityIcons name="volume-high" size={26} color="#0E8D4B" />
        </View>
        <View className="h-1.5 w-28 rounded-full bg-[#D7DFDB]">
          <View className="h-1.5 w-16 rounded-full bg-[#0E8D4B]" />
        </View>
      </View>

      <View className="mt-20 rounded-t-[34px] bg-[#F4F8F5] px-6 pb-10 pt-4">
        <View className="self-center h-1.5 w-14 rounded-full bg-[#DBE3DF]" />
        <Text className="mt-8 text-center text-[14px] font-semibold tracking-[2px] text-[#0E8D4B]">
          RECORDING
        </Text>
        <Text className="mt-2 text-center text-[12px] text-muted">
          Repeat the phrase after the beep
        </Text>

        <View className="mt-8 flex-row items-end justify-center gap-[8px]">
          {[22, 34, 48, 28, 56, 38, 50, 26, 40, 30].map((height, index) => (
            <View
              key={index}
              className={`w-[5px] rounded-full ${index % 3 === 1 ? "bg-[#18BF53]" : "bg-[#0E8D4B]"}`}
              style={{ height }}
            />
          ))}
        </View>

        <Pressable
          onPress={() => router.push("/practice/recording")}
          className="mt-8 self-center h-24 w-24 items-center justify-center rounded-full bg-[#10A63D]"
          style={{
            shadowColor: "#0E8D4B",
            shadowOpacity: 0.22,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: 10 },
            elevation: 7,
          }}
        >
          <MaterialCommunityIcons name="microphone" size={34} color="#FFFFFF" />
        </Pressable>
      </View>
    </FlowScreen>
  );
}
