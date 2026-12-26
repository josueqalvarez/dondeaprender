-- Ejecutar en Supabase (SQL Editor) DESPUÉS de desplegar en Render: la versión anterior del
-- sitio no interpreta las imágenes y las mostraría como texto. Se puede ejecutar más de una vez.
-- Cuando esté hecho, volver a desplegar para que el HTML las incluya y borrar este archivo.
do $do$
declare r record; c text;
begin
  select content into strict c from public.articles where slug = 'emprendimientos-creativos-desde-casa' for update;
  for r in select * from (values
    ('## 1. Velas artesanales', '![Velas de colores en frascos de vidrio atados con cordel, vistas desde arriba](/images/articulos/velas-artesanales.webp)'),
    ('## 2. Repostería por encargo', '![Pastel de cumpleaños de chocolate decorado con rosas de crema](/images/articulos/reposteria-por-encargo.webp)'),
    ('## 3. Pastelería para mascotas', '![Galletas para perros en forma de hueso sobre un fondo rosa](/images/articulos/pasteleria-para-mascotas.webp)'),
    ('## 4. Exfoliantes artesanales', '![Frasco abierto con exfoliante corporal de café derramado sobre mármol](/images/articulos/exfoliantes-artesanales.webp)'),
    ('## 5. Piezas en arcilla fría', '![Aretes de arcilla hechos a mano junto a herramientas y cajas con piezas de bisutería](/images/articulos/piezas-en-arcilla-fria.webp)'),
    ('## 6. Accesorios en resina', '![Colgantes de resina con flores secas y dibujos encapsulados](/images/articulos/accesorios-en-resina.webp)'),
    ('## 7. Cajas con flores eternas', '![Caja redonda con rosas rosadas y un lazo](/images/articulos/cajas-con-flores-eternas.webp)'),
    ('## 8. Decoración con globos', '![Arco de globos azules, rosados y dorados alrededor de una cortina blanca con luces](/images/articulos/decoracion-con-globos.webp)')
  ) as t(titulo, imagen) loop
    if position(r.titulo || E'\n\n' in c) = 0 then raise exception 'No se encontró el título: %', r.titulo; end if;
    if position(r.imagen in c) = 0 then c := replace(c, r.titulo || E'\n\n', r.titulo || E'\n\n' || r.imagen || E'\n\n'); end if;
  end loop;
  update public.articles set content = c, updated_at = now() where slug = 'emprendimientos-creativos-desde-casa';
end
$do$;
