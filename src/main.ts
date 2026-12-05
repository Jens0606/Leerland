const app = document.getElementById('app')!;
app.textContent = 'Leerland';
(window as unknown as { __leerland: unknown }).__leerland = { ready: true };
