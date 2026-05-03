import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii } from '../../theme';

interface Props {
  icon: any;
  color: string;
  onPress?: () => void;
}

export function SocialBtn({ icon, color, onPress }: Props) {
  return (
    <TouchableOpacity style={s.btn} onPress={onPress} activeOpacity={0.75}>
      <Ionicons name={icon} size={22} color={color} />
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  btn: {
    width: 52, height: 52,
    borderRadius: radii.button,
    borderWidth: 1.5, borderColor: colors.ivoryDark,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.ivory,
  },
});