// #debug only: a Tweakpane panel to tune the hero. "Log JSON" prints the values to paste into LOOKS in scene.js.
import { Pane } from 'tweakpane';

export function panel({ state, look, signal }) {
  const pane = new Pane({ title: 'Hero' });
  signal.addEventListener('abort', () => pane.dispose(), { once:true });
  pane.addBinding(state, 'p', { min: 0, max: 1, label: 'story' });
  pane.addBinding(state, 'glow', { min: 0, max: 2, label: 'sun glow' });
  // The scene reads the palette every frame, so edits show at once.
  for (const key of Object.keys(look)) pane.addBinding(look, key);
  pane.addButton({ title: 'Log JSON' }).on('click', () => console.log(JSON.stringify(look)));
}
