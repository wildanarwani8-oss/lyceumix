import * as THREE from 'three';
import * as xb from 'xrblocks';
import {ClassroomScene, detectSoftwareWebGL} from './scene/ClassroomScene';
import {AppShell} from './ui/AppShell';

function startSoftwareWebGLPacedLoop(renderer: THREE.WebGLRenderer) {
  xb.core.pause();

  const afterDraw = (cb: () => void) => {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    if (!sync) {
      window.setTimeout(cb, 80);
      return;
    }
    const poll = () => {
      const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (status === gl.UNSIGNALED) {
        window.setTimeout(poll, 5);
      } else {
        gl.deleteSync(sync);
        window.setTimeout(cb, 80);
      }
    };
    window.setTimeout(poll, 5);
  };

  const tick = () => {
    if (xb.core.lifecycle === 'disposed' || xb.core.lifecycle === 'disposing') {
      return;
    }
    xb.core.stepFrame(80);
    afterDraw(tick);
  };

  afterDraw(tick);
}

async function bootstrap() {
  const isSoftwareGl = detectSoftwareWebGL();
  const useSimulator = new URLSearchParams(window.location.search).has(
    'simulator',
  );

  const options = new xb.Options();
  options.antialias = !isSoftwareGl;
  options.enableSimulator = useSimulator;
  options.xrButton.enabled = useSimulator;
  options.xrButton.showEnterSimulatorButton = useSimulator;
  options.setAppTitle('LYCEUM|IX');
  options.setAppDescription(
    'Kelas Satir Anti-Apatis Generasi Emas · Ainun Superbrain (30 AI)',
  );

  const classroomScene = new ClassroomScene();
  xb.add(classroomScene);
  await xb.init(options);

  const renderer = xb.core.renderer as THREE.WebGLRenderer;
  if (isSoftwareGl && renderer) {
    startSoftwareWebGLPacedLoop(renderer);
  }

  const root = document.getElementById('root');
  if (root) {
    new AppShell(root, classroomScene);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  void bootstrap();
});
