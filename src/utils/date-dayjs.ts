import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import type { ConfigType, OpUnitType } from 'dayjs'

dayjs.extend(relativeTime)

// 格式化日期
export function formatDate(date: ConfigType, format = 'YYYY-MM-DD'): string {
  return dayjs(date).format(format)
}

// 格式化日期时间
export function formatDateTime(date: ConfigType): string {
  return dayjs(date).format('YYYY-MM-DD HH:mm:ss')
}

// 获取相对时间
export function fromNow(date: ConfigType): string {
  return dayjs(date).fromNow()
}

// 计算时间差
export function diffTime(
  date1: ConfigType,
  date2: ConfigType,
  unit: OpUnitType = 'day'
): number {
  return dayjs(date1).diff(dayjs(date2), unit)
}

// 日期加减
export function addTime(
  date: ConfigType,
  value: number,
  unit: OpUnitType = 'day'
): string {
  return dayjs(date).add(value, unit as any).format('YYYY-MM-DD')
}

// 日期比较
export function isBefore(date1: ConfigType, date2: ConfigType): boolean {
  return dayjs(date1).isBefore(dayjs(date2))
}

export function isAfter(date1: ConfigType, date2: ConfigType): boolean {
  return dayjs(date1).isAfter(dayjs(date2))
}
