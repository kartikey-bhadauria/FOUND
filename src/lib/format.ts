import { formatDistanceToNowStrict } from "date-fns";
export function ago(iso: string): string {
  return `${formatDistanceToNowStrict(new Date(iso))} ago`;
}
