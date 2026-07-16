type Props = {
  title: string;
}
export default function Column({title}) {
  return (
  <>
    <div>{title}</div>
    {children}
  </>
  );

}
