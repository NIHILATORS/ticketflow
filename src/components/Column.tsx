type Props = {
  title: string;
}
export default function Column({title, children}) {
  return (
  <>
    <div>{title}</div>
    {children}
  </>
  );

}
