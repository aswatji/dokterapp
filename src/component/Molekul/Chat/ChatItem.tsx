import IsMeChat from "./isMeChat";
// Update the import path to match the actual file name and case
import OtherChat from "./otherChat";

interface Props {
  isMe?: boolean;
  text?: string;
  date?: string;
  photo?: any;
}

export default function ChatItem({ isMe, text, date, photo }: Props) {
  if (isMe) {
    return <IsMeChat text={text} date={date} />;
  }
  return <OtherChat text={text} date={date} photo={photo} />;
}
