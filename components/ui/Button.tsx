import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from "react-native";
import { useTheme } from "../../hooks/useTheme";
import {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
} from "../../constants/theme";
import { LinearGradient } from "expo-linear-gradient";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger" | "outline";
  size?: "small" | "medium" | "large";
  isLoading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
  accessibilityLabel?: string;
}

interface IconWithColorProps {
  color?: string;
}

type ButtonVariant = NonNullable<ButtonProps["variant"]>;
type ButtonSize = NonNullable<ButtonProps["size"]>;

function getBackgroundColor(
  variant: ButtonVariant,
  surfaceLight: string,
): string {
  const map: Record<ButtonVariant, string> = {
    primary: Colors.primary,
    secondary: surfaceLight,
    danger: Colors.critical,
    outline: "transparent",
  };
  return map[variant];
}

function getTextColor(variant: ButtonVariant, textColor: string): string {
  const map: Record<ButtonVariant, string> = {
    primary: "#FFFFFF",
    danger: "#FFFFFF",
    secondary: textColor,
    outline: Colors.primary,
  };
  return map[variant];
}

function getHeight(size: ButtonSize): number {
  const map: Record<ButtonSize, number> = {
    small: 36,
    medium: 48,
    large: 56,
  };
  return map[size];
}

function renderButtonContent(
  isLoading: boolean,
  textColor: string,
  icon: React.ReactNode,
  textStyle: TextStyle | undefined,
  title: string,
) {
  if (isLoading) {
    return <ActivityIndicator color={textColor} size="small" />;
  }

  return (
    <>
      {React.isValidElement<IconWithColorProps>(icon)
        ? React.cloneElement(icon, { color: textColor })
        : null}
      <Text
        style={[
          styles.text,
          { color: textColor, marginLeft: icon ? Spacing.sm : 0 },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </>
  );
}

export function Button({
  title,
  onPress,
  variant = "primary",
  size = "medium",
  isLoading = false,
  disabled = false,
  style,
  textStyle,
  icon,
  accessibilityLabel,
}: ButtonProps) {
  const { colors } = useTheme();
  const resolvedVariant: ButtonVariant = variant;
  const resolvedSize: ButtonSize = size;
  const isOutline = resolvedVariant === "outline";
  const shouldUseGradient =
    resolvedVariant === "primary" && !disabled && !isLoading;
  const resolvedTextColor = getTextColor(resolvedVariant, colors.text);
  const label = accessibilityLabel ?? title;

  const content = renderButtonContent(
    isLoading,
    resolvedTextColor,
    icon,
    textStyle,
    title,
  );

  const containerStyle = [
    styles.container,
    { height: getHeight(resolvedSize) },
    isOutline && { borderWidth: 1, borderColor: Colors.primary },
    !isOutline && {
      backgroundColor: getBackgroundColor(resolvedVariant, colors.surfaceLight),
    },
    (disabled || isLoading) && styles.disabled,
    style,
  ];

  if (shouldUseGradient) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || isLoading}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <LinearGradient
          colors={[Colors.primary, Colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={containerStyle}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
  },
  text: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
  },
  disabled: {
    opacity: 0.5,
  },
});
