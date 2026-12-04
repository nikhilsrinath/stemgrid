import SimulatorCanvas from '@stemgrid/simulator/canvas';

/* The simulator on its own, for building and testing it without the main app.
   ?demo and ?demo=parts work here too: the engine reads them itself. */
export default function Page() {
  return <SimulatorCanvas />;
}
