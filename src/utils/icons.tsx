import {
  FiWifi,
  FiHome,
  FiDroplet,
  FiUsers,
  FiCoffee,
  FiMap,
  FiHeadphones,
  FiSun,
  FiCompass,
} from 'react-icons/fi'
import { GiCampfire, GiMountainRoad, GiPineTree, GiWaterfall, GiHiking, GiTreeBranch, GiBabyBottle } from 'react-icons/gi'
import { FaCarSide, FaMotorcycle, FaPlaneArrival } from 'react-icons/fa'
import type { IconType } from 'react-icons'

export const iconMap: Record<string, IconType> = {
  wifi: FiWifi,
  parking: FiHome,
  fire: GiCampfire,
  water: FiDroplet,
  mountain: GiMountainRoad,
  family: FiUsers,
  food: FiCoffee,
  infant: GiBabyBottle,
  guide: FiCompass,
  garden: GiTreeBranch,
  support: FiHeadphones,
  walk: GiHiking,
  lake: FiDroplet,
  tree: GiPineTree,
  waterfall: GiWaterfall,
  sunrise: FiSun,
  taxi: FaCarSide,
  map: FiMap,
  bike: FaMotorcycle,
  pickup: FaPlaneArrival,
  trek: GiHiking,
}

export function getIcon(name: string): IconType {
  return iconMap[name] ?? FiCompass
}
