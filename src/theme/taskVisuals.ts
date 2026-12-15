import { Disc3, Droplets, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react-native';

import type { TaskCategory } from '../domain/types';

export interface TaskVisual {
  icon: LucideIcon;
  iconColor: string;
  iconBackground: string;
}

export const taskVisuals: Record<TaskCategory, TaskVisual> = {
  brakes: { icon: Disc3, iconColor: '#C64319', iconBackground: '#FFE4D8' },
  oil: { icon: Droplets, iconColor: '#8B651D', iconBackground: '#F8EBCB' },
  inspection: { icon: Wrench, iconColor: '#246A59', iconBackground: '#DCEFE8' },
  insurance: { icon: ShieldCheck, iconColor: '#3F5877', iconBackground: '#E4EAF2' },
};
