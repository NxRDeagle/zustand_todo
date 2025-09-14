export interface IInputTaskProps {
  id: string;
  title: string;
  onDo: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onRemove: (id: string) => void;
}
