// #debug only: a Tweakpane panel to tune the hero. "Log JSON" prints the values to paste into LOOKS in scene.js.
import { Pane } from 'tweakpane';

export function panel({ state, look, sea, cloudMat, landMat }) {
  const pane = new Pane({ title: 'Hero' });
  pane.addBinding(state, 'p', { min: 0, max: 1, label: 'story' });
  pane.addBinding(state, 'dawn', { min: 0, max: 1, label: 'daylight' });
  pane.addBinding(state, 'glow', { min: 0, max: 2, label: 'sun glow' });
  const apply = () => {
    sea.material.uniforms.shallow.value.set(look.sea); sea.material.uniforms.deep.value.set(look.deep);
    cloudMat.color.set(look.cloud); landMat.color.set(look.land);
  };
  for (const key of ['zenith', 'horizon', 'sea', 'deep', 'land', 'sand', 'cloud']) pane.addBinding(look, key).on('change', apply);
  pane.addButton({ title: 'Log JSON' }).on('click', () => console.log(JSON.stringify(look)));
}
