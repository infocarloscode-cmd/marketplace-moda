-- supabase/esquema.sql
--
-- Esquema de la base de datos del marketplace.
-- Cómo usarlo: Supabase → SQL Editor → pegar todo este archivo → Run.
--
-- Reglas clave:
--  * El público solo LEE tiendas activas, prendas aprobadas y reseñas.
--  * Los pedidos se crean SOLO con la función crear_pedido(): el precio y el
--    stock se calculan en el servidor, nunca se confía en lo que manda el navegador.
--  * Las reseñas se crean SOLO con crear_resena(): exige código de pedido +
--    teléfono, pedido entregado y que incluya prendas de esa tienda.
--  * Cada tienda edita solo su catálogo (tabla store_members).
--  * Los administradores (tabla admins) aprueban prendas y gestionan pedidos.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------

create table if not exists stores (
    id            bigint generated always as identity primary key,
    slug          text unique not null,
    name          text not null,
    logo_url      text,
    banner_url    text,
    description   text,                -- frase corta
    story         text,                -- historia de la marca
    vibe          text,
    tags          text[] default '{}',
    zone          text,                -- Lechería / Barcelona / Puerto La Cruz
    lat           double precision,    -- ubicación de la tienda (para estimar el tiempo de entrega)
    lon           double precision,
    instagram     text,
    delivery_time text,
    verified      boolean default false,  -- mercancía original verificada
    founder       boolean default false,  -- Tienda Fundadora (sin comisión)
    is_new        boolean default true,
    active        boolean default false,  -- visible en el marketplace
    -- Margen del marketplace: la tienda recibe precio × (1 − commission).
    -- Se acuerda con cada tienda (la app vende a precio de tienda).
    commission    numeric(4,3) default 0.12,
    free_until    date,                   -- hasta esta fecha el margen es 0 (período gratis)
    created_at    timestamptz default now()
);

-- Bases creadas antes de añadir la ubicación
alter table stores add column if not exists lat double precision;
alter table stores add column if not exists lon double precision;

-- Datos privados de contacto de la tienda (solo admin y la propia tienda)
create table if not exists store_private (
    store_id      bigint primary key references stores(id) on delete cascade,
    whatsapp      text,
    contact_name  text,
    notes         text
);

create table if not exists products (
    id               bigint generated always as identity primary key,
    store_id         bigint not null references stores(id) on delete cascade,
    name             text not null,
    description      text,
    price            numeric(10,2) not null check (price > 0),
    image_url        text not null,
    category         text,
    style            text,
    occasions        text[] default '{}',
    featured         boolean default false,
    delivery_express boolean default true,
    active           boolean default true,
    approved         boolean default false,   -- control de calidad de la plataforma
    updated_at       timestamptz default now(),
    created_at       timestamptz default now()
);

-- Ficha técnica de la prenda (tela, calce, cuidados y medidas por talla en cm).
-- Forma: {"tela": "...", "calce": "Regular", ..., "medidas": {"M": {"pecho": 102, "largo": 70}}}
alter table products add column if not exists ficha jsonb not null default '{}'::jsonb;

create table if not exists variants (
    id         bigint generated always as identity primary key,
    product_id bigint not null references products(id) on delete cascade,
    size       text not null,
    color      text,
    stock      integer not null default 0 check (stock >= 0),
    unique (product_id, size, color)
);

create table if not exists orders (
    id             bigint generated always as identity primary key,
    code           text unique not null,
    customer_name  text not null,
    phone          text not null,
    address        text not null,
    zone           text not null,
    payment_method text not null check (payment_method in ('transfer', 'cash')),
    exchange_rate  numeric(12,4),
    subtotal       numeric(10,2) not null,
    delivery_fee   numeric(10,2) not null,
    total          numeric(10,2) not null,
    delivery_type  text default 'express',   -- 'express' | 'programada'
    status         text not null default 'pendiente'
                   check (status in ('pendiente', 'confirmado', 'en_camino', 'entregado', 'cancelado')),
    created_at     timestamptz default now()
);

-- Bases creadas antes del tipo de entrega
alter table orders add column if not exists delivery_type text default 'express';

create table if not exists order_items (
    id         bigint generated always as identity primary key,
    order_id   bigint not null references orders(id) on delete cascade,
    store_id   bigint not null references stores(id),
    product_id bigint references products(id) on delete set null,
    variant_id bigint references variants(id) on delete set null,
    name       text not null,
    size       text not null,
    unit_price numeric(10,2) not null,
    quantity   integer not null check (quantity > 0),
    -- Respuesta de la tienda, como en DoorDash:
    -- nuevo → aceptado (tiene la prenda) → listo (empaquetada para el motorizado)
    -- sin_stock = la tienda no la tiene (el equipo llama al cliente)
    store_status text not null default 'nuevo'
                 check (store_status in ('nuevo', 'aceptado', 'listo', 'sin_stock')),
    store_payout numeric(10,2) not null default 0  -- lo que se le paga a la tienda por esta línea
);

create table if not exists reviews (
    id          bigint generated always as identity primary key,
    store_id    bigint not null references stores(id) on delete cascade,
    order_id    bigint not null references orders(id) on delete cascade,
    author_name text not null,
    rating      smallint not null check (rating between 1 and 5),
    comment     text not null check (char_length(comment) between 10 and 1000),
    created_at  timestamptz default now(),
    unique (store_id, order_id)   -- una reseña por tienda y pedido
);

create table if not exists store_members (
    user_id  uuid not null references auth.users(id) on delete cascade,
    store_id bigint not null references stores(id) on delete cascade,
    primary key (user_id, store_id)
);

create table if not exists admins (
    user_id uuid primary key references auth.users(id) on delete cascade
);

-- Tarifas de delivery: deben coincidir con ZONAS en src/config/marca.js
create table if not exists zones (
    id   text primary key,
    name text not null,
    fee  numeric(10,2) not null
);
insert into zones (id, name, fee) values
    ('lecheria', 'Lechería', 2),
    ('barcelona', 'Barcelona', 3),
    ('plc', 'Puerto La Cruz', 3),
    ('nacional', 'Otra ciudad (envío a coordinar)', 0)
on conflict (id) do nothing;

create index if not exists products_store_idx on products(store_id);
create index if not exists variants_product_idx on variants(product_id);
create index if not exists reviews_store_idx on reviews(store_id);
create index if not exists order_items_order_idx on order_items(order_id);

-- ---------------------------------------------------------------------------
-- Funciones auxiliares
-- ---------------------------------------------------------------------------

create or replace function es_admin() returns boolean
language sql stable security definer set search_path = public as $$
    select exists (select 1 from admins where user_id = auth.uid());
$$;

-- Admin con sesión, o el propio dueño del proyecto desde el SQL Editor / service_role
create or replace function puede_moderar() returns boolean
language sql stable set search_path = public as $$
    select es_admin() or session_user = 'postgres' or coalesce(auth.role(), '') = 'service_role';
$$;

create or replace function es_de_mi_tienda(p_store_id bigint) returns boolean
language sql stable security definer set search_path = public as $$
    select exists (select 1 from store_members where user_id = auth.uid() and store_id = p_store_id);
$$;

-- ---------------------------------------------------------------------------
-- Seguridad por filas (RLS)
-- ---------------------------------------------------------------------------

alter table stores        enable row level security;
alter table products      enable row level security;
alter table variants      enable row level security;
alter table orders        enable row level security;
alter table order_items   enable row level security;
alter table reviews       enable row level security;
alter table store_members enable row level security;
alter table admins        enable row level security;
alter table zones         enable row level security;
alter table store_private enable row level security;

create policy "contacto privado" on store_private for all
    using (es_admin() or es_de_mi_tienda(store_id))
    with check (es_admin() or es_de_mi_tienda(store_id));

-- Lectura pública
create policy "zonas públicas" on zones for select using (true);
create policy "tiendas activas públicas" on stores for select
    using (active or es_admin() or es_de_mi_tienda(id));
create policy "prendas aprobadas públicas" on products for select
    using ((active and approved) or es_admin() or es_de_mi_tienda(store_id));
create policy "tallas públicas" on variants for select using (true);
create policy "reseñas públicas" on reviews for select using (true);

-- La tienda edita su perfil (no puede auto-verificarse ni cambiar su comisión: ver trigger)
create policy "tienda edita su perfil" on stores for update
    using (es_de_mi_tienda(id) or es_admin());
create policy "admin crea tiendas" on stores for insert with check (es_admin());

-- La tienda gestiona sus prendas; quedan sin aprobar hasta revisión
create policy "tienda crea prendas" on products for insert
    with check ((es_de_mi_tienda(store_id) and approved = false) or es_admin());
create policy "tienda edita prendas" on products for update
    using (es_de_mi_tienda(store_id) or es_admin());
create policy "tienda borra prendas" on products for delete
    using (es_de_mi_tienda(store_id) or es_admin());

create policy "tienda gestiona tallas" on variants for all
    using (es_admin() or exists (select 1 from products p where p.id = product_id and es_de_mi_tienda(p.store_id)))
    with check (es_admin() or exists (select 1 from products p where p.id = product_id and es_de_mi_tienda(p.store_id)));

-- Pedidos: solo admin lee todo; la tienda ve las líneas de sus prendas
create policy "admin ve pedidos" on orders for select using (es_admin());
create policy "admin actualiza pedidos" on orders for update using (es_admin());
create policy "admin ve líneas" on order_items for select using (es_admin() or es_de_mi_tienda(store_id));
create policy "tienda confirma líneas" on order_items for update using (es_admin() or es_de_mi_tienda(store_id));

create policy "admin gestiona miembros" on store_members for all using (es_admin()) with check (es_admin());
create policy "miembro se ve a sí mismo" on store_members for select using (user_id = auth.uid());
create policy "admin ve admins" on admins for select using (es_admin());

-- Una tienda no puede marcarse verificada, fundadora ni tocar su comisión
create or replace function proteger_campos_tienda() returns trigger
language plpgsql set search_path = public as $$
begin
    if not puede_moderar() then
        new.verified   := old.verified;
        new.founder    := old.founder;
        new.commission := old.commission;
        new.free_until := old.free_until;
        new.active     := old.active;
        new.slug       := old.slug;
    end if;
    return new;
end $$;
drop trigger if exists trg_proteger_tienda on stores;
create trigger trg_proteger_tienda before update on stores
    for each row execute function proteger_campos_tienda();

-- Una tienda no puede auto-aprobar prendas; si edita una prenda, vuelve a revisión
create or replace function proteger_aprobacion() returns trigger
language plpgsql set search_path = public as $$
begin
    if not puede_moderar() then
        if tg_op = 'INSERT' then
            new.approved := false;
        elsif new.name is distinct from old.name
           or new.image_url is distinct from old.image_url
           or new.price is distinct from old.price then
            new.approved := false;
        else
            new.approved := old.approved;
        end if;
    end if;
    new.updated_at := now();
    return new;
end $$;
drop trigger if exists trg_proteger_aprobacion on products;
create trigger trg_proteger_aprobacion before insert or update on products
    for each row execute function proteger_aprobacion();

-- ---------------------------------------------------------------------------
-- crear_pedido: valida stock, calcula precios en el servidor y descuenta stock
-- ---------------------------------------------------------------------------

-- ---------------------------------------------------------------------------
-- Envío por distancia (misma fórmula que src/lib/tiempoEntrega.js y la tabla
-- ENVIO de src/config/marca.js: si cambias una, cambia la otra).
-- ---------------------------------------------------------------------------
create or replace function km_linea(lat1 double precision, lon1 double precision, lat2 double precision, lon2 double precision)
returns double precision language sql immutable as $$
    select 6371 * 2 * asin(sqrt(
        power(sin(radians(lat2 - lat1) / 2), 2)
        + cos(radians(lat1)) * cos(radians(lat2)) * power(sin(radians(lon2 - lon1) / 2), 2)));
$$;

-- Precio Express por km de recorrido (tarifas provisionales)
create or replace function tarifa_express(km double precision) returns numeric language sql immutable as $$
    select case
        when km <= 5  then 3.5
        when km <= 10 then 4.5
        when km <= 15 then 5.5
        when km <= 20 then 6.5
        else 6.5 + ceil(km - 20) * 0.35
    end::numeric;
$$;

-- Km por calle del recorrido: tienda más lejana → la más cercana pendiente → … → cliente.
-- Sin coordenadas: misma ciudad 4 km, otra ciudad 12 km, +3 km por tienda extra.
create or replace function km_ruta_tiendas(p_tiendas bigint[], p_zona text, p_lat double precision, p_lon double precision)
returns double precision language plpgsql stable as $$
declare
    v_lat double precision; v_lon double precision;
    v_km double precision := 0;
    v_sig record;
    v_pend bigint[];
    v_prefijo text := case p_zona when 'lecheria' then 'lech' when 'barcelona' then 'barc' when 'plc' then 'puerto' else '~' end;
begin
    if p_lat is null or p_lon is null
       or exists (select 1 from stores where id = any(p_tiendas) and (lat is null or lon is null)) then
        select max(case when lower(coalesce(zone, '')) like v_prefijo || '%' then 4 else 12 end) + 3 * (count(*) - 1)
          into v_km from stores where id = any(p_tiendas);
        return coalesce(v_km, 0);
    end if;

    -- Empieza en la tienda más lejana al cliente
    select id, lat, lon into v_sig from stores where id = any(p_tiendas)
     order by km_linea(lat, lon, p_lat, p_lon) desc limit 1;
    v_lat := v_sig.lat; v_lon := v_sig.lon;
    v_pend := array_remove(p_tiendas, v_sig.id);
    while coalesce(array_length(v_pend, 1), 0) > 0 loop
        select id, lat, lon into v_sig from stores where id = any(v_pend)
         order by km_linea(v_lat, v_lon, lat, lon) limit 1;
        v_km := v_km + km_linea(v_lat, v_lon, v_sig.lat, v_sig.lon);
        v_lat := v_sig.lat; v_lon := v_sig.lon;
        v_pend := array_remove(v_pend, v_sig.id);
    end loop;
    v_km := v_km + km_linea(v_lat, v_lon, p_lat, p_lon);
    return v_km * 1.35;
end $$;

-- Costo de envío de un pedido según su tipo. Envío gratis: apagado por ahora.
create or replace function envio_pedido(p_tiendas bigint[], p_zona text, p_tipo text, p_lat double precision, p_lon double precision)
returns numeric language sql stable as $$
    select case
        when p_zona = 'nacional' then 0
        when p_tipo = 'programada' then 3
        else tarifa_express(km_ruta_tiendas(p_tiendas, p_zona, p_lat, p_lon))
    end;
$$;

-- Firma anterior (sin tipo de envío ni coordenadas)
drop function if exists crear_pedido(text, text, text, text, text, numeric, jsonb);

create or replace function crear_pedido(
    p_nombre text,
    p_telefono text,
    p_direccion text,
    p_zona text,
    p_metodo_pago text,
    p_tasa numeric,
    p_items jsonb,         -- [{ "variant_id": 1, "quantity": 2 }, ...]
    p_tipo_envio text default 'express',      -- 'express' | 'programada'
    p_lat double precision default null,      -- dirección del cliente (del buscador)
    p_lon double precision default null
) returns json
language plpgsql security definer set search_path = public as $$
declare
    v_order_id bigint;
    v_code     text;
    v_fee      numeric;
    v_subtotal numeric := 0;
    v_item     jsonb;
    v_qty      integer;
    r          record;
    abc        text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
    if coalesce(trim(p_nombre), '') = '' or coalesce(trim(p_direccion), '') = ''
       or length(regexp_replace(coalesce(p_telefono, ''), '\D', '', 'g')) < 10 then
        raise exception 'Faltan datos de entrega o el teléfono no es válido.';
    end if;
    if jsonb_array_length(coalesce(p_items, '[]'::jsonb)) = 0 then
        raise exception 'El carrito está vacío.';
    end if;

    if not exists (select 1 from zones where id = p_zona) then raise exception 'Zona de entrega no válida.'; end if;
    if coalesce(p_tipo_envio, 'express') not in ('express', 'programada') then raise exception 'Tipo de entrega no válido.'; end if;
    v_fee := 0; -- se calcula por distancia al conocer las tiendas del pedido

    -- Código único legible (ej. K7Q-4M2)
    loop
        v_code := '';
        for i in 1..6 loop
            v_code := v_code || substr(abc, 1 + floor(random() * length(abc))::int, 1);
            if i = 3 then v_code := v_code || '-'; end if;
        end loop;
        exit when not exists (select 1 from orders where code = v_code);
    end loop;

    insert into orders (code, customer_name, phone, address, zone, payment_method, exchange_rate, subtotal, delivery_fee, total)
    values (v_code, trim(p_nombre), regexp_replace(p_telefono, '\D', '', 'g'), trim(p_direccion), p_zona,
            p_metodo_pago, p_tasa, 0, v_fee, 0)
    returning id into v_order_id;

    for v_item in select * from jsonb_array_elements(p_items) loop
        v_qty := (v_item->>'quantity')::int;
        if v_qty is null or v_qty < 1 then raise exception 'Cantidad no válida.'; end if;

        -- Bloquea la fila de la talla para evitar vender dos veces la última unidad
        select v.id as variant_id, v.size, v.stock, p.id as product_id, p.name, p.price, p.store_id,
               case when s.free_until is not null and current_date <= s.free_until then 0
                    else coalesce(s.commission, 0) end as margen
          into r
          from variants v
          join products p on p.id = v.product_id
          join stores s on s.id = p.store_id
         where v.id = (v_item->>'variant_id')::bigint
           and p.active and p.approved and s.active
         for update of v;

        if not found then raise exception 'Una de las prendas ya no está disponible.'; end if;
        if r.stock < v_qty then
            raise exception 'Solo quedan % de «%» talla %.', r.stock, r.name, r.size;
        end if;

        update variants set stock = stock - v_qty where id = r.variant_id;

        insert into order_items (order_id, store_id, product_id, variant_id, name, size, unit_price, quantity, store_payout)
        values (v_order_id, r.store_id, r.product_id, r.variant_id, r.name, r.size, r.price, v_qty,
                round(r.price * v_qty * (1 - r.margen), 2));

        v_subtotal := v_subtotal + r.price * v_qty;
    end loop;

    -- Envío por distancia con las tiendas reales del pedido
    v_fee := envio_pedido(
        (select array_agg(distinct store_id) from order_items where order_id = v_order_id),
        p_zona, coalesce(p_tipo_envio, 'express'), p_lat, p_lon);

    update orders set subtotal = v_subtotal, delivery_fee = v_fee, total = v_subtotal + v_fee,
                      delivery_type = coalesce(p_tipo_envio, 'express')
     where id = v_order_id;

    return json_build_object('codigo', v_code, 'total', v_subtotal + v_fee);
end $$;

-- Si se cancela un pedido, el stock vuelve a la tienda
create or replace function devolver_stock() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if new.status = 'cancelado' and old.status <> 'cancelado' then
        update variants v set stock = v.stock + oi.quantity
          from order_items oi
         where oi.order_id = new.id and oi.variant_id = v.id;
    end if;
    return new;
end $$;
drop trigger if exists trg_devolver_stock on orders;
create trigger trg_devolver_stock after update of status on orders
    for each row execute function devolver_stock();

-- ---------------------------------------------------------------------------
-- crear_resena: solo compradores verificados
-- ---------------------------------------------------------------------------

create or replace function crear_resena(
    p_store_id bigint,
    p_codigo text,
    p_telefono text,
    p_autor text,
    p_rating int,
    p_comentario text
) returns void
language plpgsql security definer set search_path = public as $$
declare
    v_order orders%rowtype;
begin
    select * into v_order from orders
     where code = upper(trim(p_codigo))
       and phone = regexp_replace(coalesce(p_telefono, ''), '\D', '', 'g');

    if not found then raise exception 'No encontramos un pedido con ese código y teléfono.'; end if;
    if v_order.status <> 'entregado' then raise exception 'Podrás reseñar cuando tu pedido haya sido entregado.'; end if;
    if not exists (select 1 from order_items where order_id = v_order.id and store_id = p_store_id) then
        raise exception 'Ese pedido no incluye prendas de esta tienda.';
    end if;
    if exists (select 1 from reviews where order_id = v_order.id and store_id = p_store_id) then
        raise exception 'Ya dejaste una reseña para esta tienda con ese pedido.';
    end if;

    insert into reviews (store_id, order_id, author_name, rating, comment)
    values (p_store_id, v_order.id, coalesce(nullif(trim(p_autor), ''), 'Cliente'), p_rating, trim(p_comentario));
end $$;

-- ---------------------------------------------------------------------------
-- buscar_pedido: el cliente sigue su pedido con código + teléfono
-- (devuelve solo estado y prendas, nunca dirección ni datos de otros)
-- ---------------------------------------------------------------------------

create or replace function buscar_pedido(p_codigo text, p_telefono text) returns json
language sql stable security definer set search_path = public as $$
    select json_build_object(
        'codigo', o.code,
        'estado', o.status,
        'total', o.total,
        'fecha', o.created_at,
        'lineas', coalesce((
            select json_agg(json_build_object('nombre', i.name, 'talla', i.size, 'cantidad', i.quantity, 'storeId', i.store_id))
              from order_items i where i.order_id = o.id
        ), '[]'::json)
    )
    from orders o
    where o.code = upper(trim(p_codigo))
      and o.phone = regexp_replace(coalesce(p_telefono, ''), '\D', '', 'g');
$$;

-- ---------------------------------------------------------------------------
-- Solicitudes de tiendas que quieren unirse (formulario "Vende con nosotros")
-- ---------------------------------------------------------------------------

create table if not exists store_applications (
    id          bigint generated always as identity primary key,
    store_name  text not null,
    contact     text not null,
    phone       text not null,
    instagram   text,
    zone        text,
    category    text,
    origin      text,      -- marca propia / importación / otra
    message     text,
    created_at  timestamptz default now()
);
alter table store_applications enable row level security;
create policy "cualquiera envía solicitud" on store_applications for insert with check (true);
create policy "admin ve solicitudes" on store_applications for select using (es_admin());

-- Las funciones las puede llamar cualquiera (cliente sin cuenta)
grant execute on function buscar_pedido(text, text) to anon, authenticated;
grant execute on function crear_pedido(text, text, text, text, text, numeric, jsonb, text, double precision, double precision) to anon, authenticated;
grant execute on function crear_resena(bigint, text, text, text, int, text) to anon, authenticated;

-- La app pregunta "¿soy admin?" al entrar a los paneles
grant execute on function es_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- Alta de cuentas (se entra con enlace al correo; nadie se registra solo)
-- ---------------------------------------------------------------------------
-- 1. Authentication → Users → "Add user" → "Send invitation" con el correo.
-- 2. Authentication → URL Configuration: poner el dominio en "Site URL" y
--    añadir https://TU-DOMINIO/* en "Redirect URLs".
-- 3. Dar permisos desde el SQL Editor:
--
--    -- Administrador:
--    insert into admins (user_id)
--    select id from auth.users where email = 'correo@ejemplo.com';
--
--    -- Dueño(a) de una tienda:
--    insert into store_members (user_id, store_id)
--    select u.id, s.id from auth.users u, stores s
--    where u.email = 'tienda@ejemplo.com' and s.slug = 'slug-de-la-tienda';

-- ---------------------------------------------------------------------------
-- Fotos de prendas (Storage). Bucket público de lectura; cada tienda solo
-- escribe en su carpeta fotos/<store_id>/.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create or replace function puede_subir_foto(p_nombre text) returns boolean
language sql stable security definer set search_path = public as $$
    select es_admin() or (
        (storage.foldername(p_nombre))[1] ~ '^[0-9]+$'
        and es_de_mi_tienda(((storage.foldername(p_nombre))[1])::bigint)
    );
$$;

create policy "tienda sube fotos a su carpeta" on storage.objects for insert to authenticated
    with check (bucket_id = 'fotos' and puede_subir_foto(name));
create policy "tienda borra sus fotos" on storage.objects for delete to authenticated
    using (bucket_id = 'fotos' and puede_subir_foto(name));

-- ---------------------------------------------------------------------------
-- Pedidos en vivo para las tiendas (estilo DoorDash)
-- ---------------------------------------------------------------------------

-- La tienda solo puede cambiar el estado de SUS líneas; nada más.
create or replace function proteger_linea() returns trigger
language plpgsql set search_path = public as $$
begin
    if not puede_moderar() then
        if (new.order_id, new.store_id, new.product_id, new.variant_id, new.name, new.size,
            new.unit_price, new.quantity, new.store_payout)
           is distinct from
           (old.order_id, old.store_id, old.product_id, old.variant_id, old.name, old.size,
            old.unit_price, old.quantity, old.store_payout) then
            raise exception 'Solo se puede cambiar el estado de la prenda.';
        end if;
    end if;
    return new;
end $$;
drop trigger if exists trg_proteger_linea on order_items;
create trigger trg_proteger_linea before update on order_items
    for each row execute function proteger_linea();

-- Cuando todas las tiendas del pedido aceptan, el pedido pasa solo a «confirmado»
create or replace function confirmar_si_todas_aceptan() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    update orders o set status = 'confirmado'
     where o.id = new.order_id and o.status = 'pendiente'
       and not exists (select 1 from order_items i
                        where i.order_id = o.id and i.store_status not in ('aceptado', 'listo'));
    return new;
end $$;
drop trigger if exists trg_confirmar_pedido on order_items;
create trigger trg_confirmar_pedido after update of store_status on order_items
    for each row execute function confirmar_si_todas_aceptan();

-- Pedidos de mis tiendas: sin dirección ni teléfono del cliente (de eso se
-- encarga el equipo y el motorizado). Solo el nombre de pila.
create or replace function pedidos_de_mi_tienda(p_store_id bigint) returns json
language sql stable security definer set search_path = public as $$
    select coalesce(json_agg(x order by x.fecha desc), '[]'::json) from (
        select o.code as codigo, o.status as estado, o.created_at as fecha, o.zone as zona,
               split_part(o.customer_name, ' ', 1) as cliente,
               json_agg(json_build_object(
                   'id', i.id, 'nombre', i.name, 'talla', i.size, 'cantidad', i.quantity,
                   'precio', i.unit_price, 'pago', i.store_payout, 'estadoTienda', i.store_status
               ) order by i.id) as lineas
          from orders o join order_items i on i.order_id = o.id
         where i.store_id = p_store_id
           and (es_de_mi_tienda(p_store_id) or es_admin())
           and o.created_at > now() - interval '30 days'
         group by o.id
    ) x;
$$;
grant execute on function pedidos_de_mi_tienda(bigint) to authenticated;

-- Historial de ventas de la tienda desde una fecha (reportes del panel). Sin límite de 30 días.
create or replace function ventas_de_mi_tienda(p_store_id bigint, p_desde timestamptz) returns json
language sql stable security definer set search_path = public as $$
    select coalesce(json_agg(x order by x.fecha desc), '[]'::json) from (
        select o.code as codigo, o.status as estado, o.created_at as fecha, o.zone as zona,
               split_part(o.customer_name, ' ', 1) as cliente,
               o.payment_method as "metodoPago", o.exchange_rate as tasa,
               json_agg(json_build_object(
                   'id', i.id, 'nombre', i.name, 'talla', i.size, 'cantidad', i.quantity,
                   'precio', i.unit_price, 'pago', i.store_payout, 'estadoTienda', i.store_status
               ) order by i.id) as lineas
          from orders o join order_items i on i.order_id = o.id
         where i.store_id = p_store_id
           and (es_de_mi_tienda(p_store_id) or es_admin())
           and o.created_at >= p_desde
         group by o.id
    ) x;
$$;
grant execute on function ventas_de_mi_tienda(bigint, timestamptz) to authenticated;

-- Tiempo real: avisa al panel de la tienda y al admin cuando entra o cambia algo.
-- (Realtime respeta la seguridad por filas: cada tienda solo recibe lo suyo.)
do $$ begin
    alter publication supabase_realtime add table order_items;
exception when duplicate_object then null; end $$;
do $$ begin
    alter publication supabase_realtime add table orders;
exception when duplicate_object then null; end $$;
