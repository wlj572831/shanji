export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatBoolean(value: boolean) {
  return value ? "是" : "否";
}
