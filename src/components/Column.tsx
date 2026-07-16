type Props = {
  title: string;
  children: React.ReactNode;
};

export default function Column({ title, children }: Props) {
  return (
    <>
      <div>{title}</div>
      {children}
    </>
  );
}
