DROP SEQUENCE IF EXISTS cont_deudas CASCADE;
CREATE SEQUENCE IF NOT EXISTS cont_deudas AS BIGINT START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE;
ALTER SEQUENCE IF EXISTS cont_deudas OWNER TO lehiam;

DROP TABLE IF EXISTS deudas CASCADE;
CREATE TABLE public.deudas(
    id integer PRIMARY KEY DEFAULT nextval('cont_deudas') NOT NULL,
    monto_deuda integer NOT NULL,
    descripcion text NOT NULL,
    fecha timestamp NOT NULL,
    acreedor VARCHAR NOT NULL
);

ALTER TABLE IF EXISTS deudas OWNER TO lehiam;

ALTER SEQUENCE IF EXISTS cont_deudas OWNED BY deudas.id;

