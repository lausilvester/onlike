import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

// Controla las reglas de «El muro de notas» de DISENO.md que se pueden revisar solas.
const raiz = new URL('../', import.meta.url);
const pagina = readFileSync(new URL('notas.html', raiz), 'utf8').replace(/\r\n/g, '\n');
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

const tarjetas = [...pagina.matchAll(/<article class="pin" data-g="([^"]*)">([\s\S]*?)<\/article>/g)].map(([, grupos, t]) => ({
  grupos: grupos.split(' '),
  url: t.match(/<a href="([^"]+)"/)[1],
  titulo: t.match(/<h2>(.*?)<\/h2>/)[1],
  fecha: t.match(/<time datetime="([^"]+)">/)[1],
  fechaVisible: t.match(/<time [^>]*>(.*?)<\/time>/)[1],
  fondo: t.match(/background:(#[0-9A-Fa-f]{6})/)?.[1],
  foto: t.match(/<img [^>]*>/)?.[0],
}));
const blog = [...pagina.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((m) => JSON.parse(m[1])).find((d) => d['@type'] === 'Blog');

test('cada nota en español de los datos estructurados tiene su tarjeta, con el mismo título y la misma fecha', () => {
  for (const n of blog.blogPost.filter((p) => p.inLanguage !== 'pt-BR')) {
    const t = tarjetas.find((x) => x.url === n.url);
    assert.ok(t, `Falta la tarjeta de ${n.url}`);
    assert.equal(t.titulo, n.headline);
    assert.equal(t.fecha, n.datePublished);
  }
});

test('cada tarjeta propia lleva a una página que existe y con esa fecha de publicación', () => {
  for (const t of tarjetas.filter((x) => x.url.startsWith('https://onlike.ar/'))) {
    const archivo = new URL(t.url.replace('https://onlike.ar/', ''), raiz);
    assert.ok(existsSync(archivo), `No existe ${t.url}`);
    assert.match(readFileSync(archivo, 'utf8'), new RegExp(`"datePublished": *"${t.fecha}"`), t.url);
    assert.ok(blog.blogPost.some((n) => n.url === t.url), `Falta en los datos estructurados: ${t.url}`);
  }
});

test('las tarjetas van de la más nueva a la más vieja', () => {
  const fechas = tarjetas.map((t) => t.fecha);
  assert.deepEqual(fechas, [...fechas].sort().reverse());
});

test('la fecha que se lee es la fecha de publicación', () => {
  for (const t of tarjetas) {
    const [a, m, d] = t.fecha.split('-');
    assert.equal(t.fechaVisible, `${Number(d)} ${MESES[m - 1]} ${a}`, t.titulo);
  }
});

test('cada tarjeta tiene filtros válidos', () => {
  for (const t of tarjetas) for (const g of t.grupos) assert.ok(['neg', 'des', 'dat'].includes(g), `${t.titulo}: ${g}`);
});

test('cada tarjeta tiene dibujo con fondo de la paleta o foto propia con descripción', () => {
  for (const t of tarjetas) {
    if (t.foto) {
      assert.ok(t.foto.match(/alt="([^"]{10,})"/), `Foto sin descripción: ${t.titulo}`);
      const src = t.foto.match(/src="([^"]+)"/)[1];
      assert.match(src, /^assets\//, `La foto va con ruta corta, para que se vea en la vista previa: ${src}`);
      assert.ok(existsSync(new URL(src, raiz)), `No existe ${src}`);
    } else assert.ok(['#131625', '#2E2A5C', '#A08AE5', '#C8FF00'].includes(t.fondo), `${t.titulo}: fondo ${t.fondo}`);
  }
});

test('dos tarjetas seguidas no repiten fondo y el lima aparece una vez cada doce', () => {
  tarjetas.forEach((t, i) => { if (i && t.fondo) assert.notEqual(t.fondo, tarjetas[i - 1].fondo, t.titulo); });
  assert.ok(tarjetas.filter((t) => t.fondo === '#C8FF00').length <= Math.ceil(tarjetas.length / 12));
});
