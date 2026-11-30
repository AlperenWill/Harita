export function createPlayer(spawn, world) {
  const player = { ...spawn, y: world.ground(spawn.x, spawn.z) };
  const keys = new Set();
  const stick = { x: 0, y: 0 };
  const control = { running: false };

  function move(x, z) {
    const y = world.ground(x, z);
    if (Math.abs(y - player.y) > .23 || !world.occupiable(x, z, y)) return false;
    Object.assign(player, { x, y, z });
    return true;
  }

  function step(seconds) {
    const down = (...codes) => codes.some(code => keys.has(code)) ? 1 : 0;
    const x = down('KeyD','ArrowRight') - down('KeyA','ArrowLeft') + stick.x;
    const z = down('KeyW','ArrowUp') - down('KeyS','ArrowDown') - stick.y;
    const distance = seconds * (control.running || down('ShiftLeft','ShiftRight') ? 5.6 : 2.8)
      / Math.max(1, Math.hypot(x,z));
    const sin = Math.sin(player.yaw), cos = Math.cos(player.yaw);
    const dx = (x*cos+z*sin)*distance, dz = (x*sin-z*cos)*distance;
    const pieces = Math.ceil(Math.hypot(dx,dz) / .055);
    for (let i = 0; i < pieces; i++) {
      const x = player.x + dx / pieces, z = player.z + dz / pieces;
      if (!move(x, z)) {
        move(x, player.z);
        move(player.x, z);
      }
    }
  }

  return Object.assign(control, {
    player, keys, stick, step,
    turn(x,y, sensitivity) {
      player.yaw = (player.yaw + x * sensitivity) % (Math.PI * 2);
      player.pitch = Math.max(-1.35, Math.min(1.35, player.pitch - y * sensitivity));
    },
    clear() {
      keys.clear();
      stick.x = 0;
      stick.y = 0;
      control.running = false;
    },
  });
}
