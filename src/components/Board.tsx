import Column from './Column.tsx'
import Ticket from './Ticket.tsx'

export default function Board() {
  return (
    <>
        <Column title="To Do">
          <Ticket />
          <Ticket />
        </Column>
        <Column title="In Progess">
          <Ticket />
          <Ticket />
          <Ticket />
          <Ticket />
        </Column>
        <Column title="Validating">
          <Ticket />
          <Ticket />
          <Ticket />
        </Column>
        <Column title="Done">
          <Ticket />
          <Ticket />
          <Ticket />
        </Column>
    </>
  );
}
