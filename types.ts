export interface Message {
  id: number;
  text: string;
  title: string;
}

export interface PetalProps {
  id: number;
  d: string;
  fill: string;
  onClick: (id: number) => void;
  isActive: boolean;
  delay: number;
}
