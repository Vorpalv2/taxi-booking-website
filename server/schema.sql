--
-- PostgreSQL database dump
--


-- Dumped from database version 17.11
-- Dumped by pg_dump version 17.11

-- Started on 2026-12-12 18:33:50

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 224 (class 1259 OID 24961)
-- Name: about_content; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.about_content (
    id integer DEFAULT 1 NOT NULL,
    heading character varying(255) DEFAULT ''::character varying,
    description text DEFAULT ''::text,
    image_path text DEFAULT ''::text,
    button_text character varying(255) DEFAULT ''::character varying,
    button_link text DEFAULT ''::text,
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 218 (class 1259 OID 24906)
-- Name: admin_users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.admin_users (
    id integer NOT NULL,
    email character varying(255) NOT NULL,
    password_hash text NOT NULL,
    created_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 217 (class 1259 OID 24905)
-- Name: admin_users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.admin_users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;



--
-- TOC entry 5088 (class 0 OID 0)
-- Dependencies: 217
-- Name: admin_users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.admin_users_id_seq OWNED BY public.admin_users.id;


--
-- TOC entry 223 (class 1259 OID 24944)
-- Name: banners; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.banners (
    id integer NOT NULL,
    title character varying(255) DEFAULT ''::character varying,
    subtitle character varying(255) DEFAULT ''::character varying,
    description text DEFAULT ''::text,
    image_path text DEFAULT ''::text,
    button_text character varying(255) DEFAULT ''::character varying,
    button_link text DEFAULT ''::text,
    is_active boolean DEFAULT true,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 222 (class 1259 OID 24943)
-- Name: banners_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.banners_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;



--
-- TOC entry 5089 (class 0 OID 0)
-- Dependencies: 222
-- Name: banners_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.banners_id_seq OWNED BY public.banners.id;


--
-- TOC entry 220 (class 1259 OID 24918)
-- Name: bookings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bookings (
    id integer NOT NULL,
    pickup_location text NOT NULL,
    drop_location text NOT NULL,
    pickup_datetime timestamp without time zone NOT NULL,
    vehicle_type character varying(150) NOT NULL,
    status character varying(50) DEFAULT 'Pending'::character varying,
    created_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 219 (class 1259 OID 24917)
-- Name: bookings_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bookings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;



--
-- TOC entry 5090 (class 0 OID 0)
-- Dependencies: 219
-- Name: bookings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bookings_id_seq OWNED BY public.bookings.id;


--
-- TOC entry 232 (class 1259 OID 25032)
-- Name: contact_settings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.contact_settings (
    id integer DEFAULT 1 NOT NULL,
    company_name character varying(255) DEFAULT ''::character varying,
    company_description text DEFAULT ''::text,
    phone1 character varying(50) DEFAULT ''::character varying,
    phone2 character varying(50) DEFAULT ''::character varying,
    email character varying(255) DEFAULT ''::character varying,
    address text DEFAULT ''::text,
    google_map_url text DEFAULT ''::text,
    facebook_url text DEFAULT ''::text,
    instagram_url text DEFAULT ''::text,
    youtube_url text DEFAULT ''::text,
    linkedin_url text DEFAULT ''::text,
    x_url text DEFAULT ''::text,
    updated_at timestamp without time zone DEFAULT now(),
    logo character varying(500) DEFAULT ''::character varying
);



--
-- TOC entry 235 (class 1259 OID 25072)
-- Name: gallery; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.gallery (
    id integer NOT NULL,
    image_path text NOT NULL,
    is_active boolean DEFAULT true,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 234 (class 1259 OID 25071)
-- Name: gallery_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.gallery_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;



--
-- TOC entry 5091 (class 0 OID 0)
-- Dependencies: 234
-- Name: gallery_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.gallery_id_seq OWNED BY public.gallery.id;


--
-- TOC entry 237 (class 1259 OID 25084)
-- Name: routes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.routes (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    image_path text NOT NULL,
    description text,
    is_active boolean DEFAULT true,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 236 (class 1259 OID 25083)
-- Name: routes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.routes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;



--
-- TOC entry 5092 (class 0 OID 0)
-- Dependencies: 236
-- Name: routes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.routes_id_seq OWNED BY public.routes.id;


--
-- TOC entry 226 (class 1259 OID 24976)
-- Name: services; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.services (
    id integer NOT NULL,
    title character varying(255) DEFAULT ''::character varying,
    description text DEFAULT ''::text,
    image text DEFAULT ''::text,
    link text DEFAULT ''::text,
    button_text character varying(255) DEFAULT ''::character varying,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 225 (class 1259 OID 24975)
-- Name: services_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.services_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;



--
-- TOC entry 5093 (class 0 OID 0)
-- Dependencies: 225
-- Name: services_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.services_id_seq OWNED BY public.services.id;


--
-- TOC entry 233 (class 1259 OID 25054)
-- Name: services_settings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.services_settings (
    id integer DEFAULT 1 NOT NULL,
    section_heading character varying(255) DEFAULT ''::character varying,
    section_description text DEFAULT ''::text,
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 221 (class 1259 OID 24928)
-- Name: site_hero; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.site_hero (
    id integer DEFAULT 1 NOT NULL,
    subtitle text DEFAULT ''::text,
    heading text DEFAULT ''::text,
    description text DEFAULT ''::text,
    background_image text DEFAULT ''::text,
    primary_button_text text DEFAULT ''::text,
    booking_title text DEFAULT ''::text,
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 228 (class 1259 OID 24992)
-- Name: taxis; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.taxis (
    id integer NOT NULL,
    name character varying(255) DEFAULT ''::character varying,
    category character varying(255) DEFAULT ''::character varying,
    description text DEFAULT ''::text,
    image text DEFAULT ''::text,
    link text DEFAULT ''::text,
    button_text character varying(255) DEFAULT ''::character varying,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now(),
    one_way_price numeric(10,2) DEFAULT 0,
    round_trip_price numeric(10,2) DEFAULT 0,
    driver_charge numeric(10,2) DEFAULT 0,
    vehicle_type character varying(50) DEFAULT ''::character varying,
    seat_capacity character varying(20) DEFAULT '6+1'::character varying
);



--
-- TOC entry 227 (class 1259 OID 24991)
-- Name: taxis_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.taxis_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;



--
-- TOC entry 5094 (class 0 OID 0)
-- Dependencies: 227
-- Name: taxis_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.taxis_id_seq OWNED BY public.taxis.id;


--
-- TOC entry 229 (class 1259 OID 25008)
-- Name: testimonial_settings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.testimonial_settings (
    id integer DEFAULT 1 NOT NULL,
    heading character varying(255) DEFAULT ''::character varying,
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 231 (class 1259 OID 25017)
-- Name: testimonials; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.testimonials (
    id integer NOT NULL,
    name character varying(255) DEFAULT ''::character varying,
    location character varying(255) DEFAULT ''::character varying,
    review text DEFAULT ''::text,
    image text DEFAULT ''::text,
    rating integer DEFAULT 5,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);



--
-- TOC entry 230 (class 1259 OID 25016)
-- Name: testimonials_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.testimonials_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;



--
-- TOC entry 5095 (class 0 OID 0)
-- Dependencies: 230
-- Name: testimonials_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.testimonials_id_seq OWNED BY public.testimonials.id;


--
-- TOC entry 4797 (class 2604 OID 24909)
-- Name: admin_users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admin_users ALTER COLUMN id SET DEFAULT nextval('public.admin_users_id_seq'::regclass);


--
-- TOC entry 4810 (class 2604 OID 24947)
-- Name: banners id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.banners ALTER COLUMN id SET DEFAULT nextval('public.banners_id_seq'::regclass);


--
-- TOC entry 4799 (class 2604 OID 24921)
-- Name: bookings id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings ALTER COLUMN id SET DEFAULT nextval('public.bookings_id_seq'::regclass);


--
-- TOC entry 4879 (class 2604 OID 25075)
-- Name: gallery id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gallery ALTER COLUMN id SET DEFAULT nextval('public.gallery_id_seq'::regclass);


--
-- TOC entry 4883 (class 2604 OID 25087)
-- Name: routes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.routes ALTER COLUMN id SET DEFAULT nextval('public.routes_id_seq'::regclass);


--
-- TOC entry 4827 (class 2604 OID 24979)
-- Name: services id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.services ALTER COLUMN id SET DEFAULT nextval('public.services_id_seq'::regclass);


--
-- TOC entry 4835 (class 2604 OID 24995)
-- Name: taxis id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.taxis ALTER COLUMN id SET DEFAULT nextval('public.taxis_id_seq'::regclass);


--
-- TOC entry 4852 (class 2604 OID 25020)
-- Name: testimonials id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.testimonials ALTER COLUMN id SET DEFAULT nextval('public.testimonials_id_seq'::regclass);


--
-- TOC entry 5069 (class 0 OID 24961)
-- Dependencies: 224
-- Data for Name: about_content; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.about_content (id, heading, description, image_path, button_text, button_link, updated_at) VALUES
('1', 'About Us – Harshu Tour and Travels', E'At Harshu Tour and Travels, we believe that every journey should be comfortable, safe, and memorable. We are dedicated to providing reliable and convenient taxi and travel services that make travelling easier for individuals, families, and business travellers. Whether you need a taxi for a short city ride, an airport transfer, an outstation journey, or a family trip, we are here to make your travel experience smooth and hassle-free.\n\nLocated in Ram Vatika Colony, Sorakha Pusta Road, Sector 115, Noida, we aim to make quality transportation accessible and convenient for our customers. Our focus is on understanding your travel requirements and providing suitable taxi services according to your needs. We value your time, comfort, and trust, and we work to make every ride a pleasant experience.', '/images/about-us-image.jpg', 'More About', '/about', '2026-12-11 11:04:28.473029');


--
-- TOC entry 5063 (class 0 OID 24906)
-- Dependencies: 218
-- Data for Name: admin_users; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.admin_users (id, email, password_hash, created_at) VALUES
('1', 'admin@gmail.com', '$2b$12$NM/IEfGthAPdamADE76KCOLlXRvHr7eQZfEdVMTJ33DzoYbNFf/Q.', '2026-12-10 13:29:34.763903');


--
-- TOC entry 5068 (class 0 OID 24944)
-- Dependencies: 223
-- Data for Name: banners; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.banners (id, title, subtitle, description, image_path, button_text, button_link, is_active, created_at, updated_at) VALUES
('2', 'HARSHU TOUR AND TRAVELS – YOUR TRUSTED TRAVEL PARTNER', 'Your Journey, Our Priority – Travel in Comfort & Style', E'Experience safe, reliable, and comfortable taxi services for every journey.\nFrom local travel to outstation trips, we make every ride smooth and hassle-free.\nBook your next journey with Harshu Tour and Travels today!', '/uploads/1796966947765-23545480.webp', 'Contact Us', '/contact', 't', '2026-12-10 14:21:12.720988', '2026-12-11 11:00:29.950985'),
('1', 'DISCOVER THE JOY OF HASSLE-FREE TRAVEL', 'Every Mile Made Memorable with Us', 'Enjoy a seamless travel experience with our trusted taxi services. Whether it''s a city ride, family trip, or outstation journey, we ensure comfort, convenience, and reliable service every step of the way.', '/uploads/1796889760740-340011900.jpg', 'Contact Us', '/contact', 't', '2026-12-10 13:32:40.818789', '2026-12-11 11:03:07.760437');


--
-- TOC entry 5065 (class 0 OID 24918)
-- Dependencies: 220
-- Data for Name: bookings; Type: TABLE DATA; Schema: public; Owner: postgres
--



--
-- TOC entry 5077 (class 0 OID 25032)
-- Dependencies: 232
-- Data for Name: contact_settings; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.contact_settings (id, company_name, company_description, phone1, phone2, email, address, google_map_url, facebook_url, instagram_url, youtube_url, linkedin_url, x_url, updated_at, logo) VALUES
('1', 'Harshu Tour and Travels', '', '7489314789', '123456789', 'designer4uh@gmail.com', 'Ram Vatika Colony, Sorakha Pusta Road, Sector 115, Noida', '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.7364048748695!2d77.40897127307538!3d28.577677086573992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef002b111671%3A0x9d5807081cc98384!2sRam%20vatika%20colony!5e0!3m2!1sen!2sin!4v1796971987140!5m2!1sen!2sin" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', 'https://www.facebook.com/', '2026-12-12 12:45:29.186486', '/uploads/1796973335783-45434049.png');


--
-- TOC entry 5080 (class 0 OID 25072)
-- Dependencies: 235
-- Data for Name: gallery; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.gallery (id, image_path, is_active, created_at, updated_at) VALUES
('2', '/uploads/1797068644614-934704100.webp', 't', '2026-12-12 15:14:04.620041', '2026-12-12 15:14:04.620041'),
('3', '/uploads/1797068652696-428256341.webp', 't', '2026-12-12 15:14:12.702345', '2026-12-12 15:14:12.702345'),
('4', '/uploads/1797068661442-683023235.jpg', 't', '2026-12-12 15:14:21.447381', '2026-12-12 15:14:21.447381'),
('1', '/uploads/1797068634837-74866726.webp', 'f', '2026-12-12 15:13:54.847006', '2026-12-12 15:14:50.396131');


--
-- TOC entry 5082 (class 0 OID 25084)
-- Dependencies: 237
-- Data for Name: routes; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.routes (id, title, slug, image_path, description, is_active, created_at, updated_at) VALUES
('2', 'Delhi to Kashi (Varanasi)', 'delhi-to-kashi-varanasi', '/uploads/1797077404318-380550101.jpg', E'Experience a spiritual journey from Delhi to the holy city of Kashi with Harshu Tour and Travels. Visit the famous Shri Kashi Vishwanath Temple, seek blessings of Lord Shiva and explore the beautiful ghats of the sacred River Ganga. This route is perfect for families, devotees and travellers looking for a peaceful spiritual experience.\nEnjoy a comfortable road journey with professional drivers and convenient pickup and drop-off facilities. You can also explore Dashashwamedh Ghat, Assi Ghat and the famous Ganga Aarti during your visit to Varanasi.', 't', '2026-12-12 17:40:06.412898', '2026-12-12 17:40:06.412898'),
('3', 'Delhi to Ayodhya', 'delhi-to-ayodhya', '/uploads/1797077513444-740853881.webp', E'Plan a memorable journey from Delhi to Ayodhya with Harshu Tour and Travels. Ayodhya, the birthplace of Lord Shri Ram, is one of India''s most sacred destinations. Visit the magnificent Ram Mandir, Hanuman Garhi and other famous religious places while enjoying a comfortable journey with your family.\nOur taxi service makes your Ayodhya trip convenient and relaxing. Whether you are planning a family pilgrimage, a group visit or a private spiritual tour, we aim to make your journey smooth and memorable.', 't', '2026-12-12 17:41:56.647476', '2026-12-12 17:41:56.647476'),
('4', 'Delhi to Prayagraj', 'delhi-to-prayagraj', '/uploads/1797077603291-459897478.jpg', E'Travel from Delhi to Prayagraj with Harshu Tour and Travels and discover one of India''s most important spiritual destinations. Prayagraj is famous for the Triveni Sangam, where the Ganga, Yamuna and mythical Saraswati rivers are believed to meet. It is an ideal destination for religious trips, family tours and cultural exploration.\n\nEnjoy a comfortable journey with convenient pickup and drop facilities. You can visit Triveni Sangam, Hanuman Mandir, Anand Bhavan and other popular attractions during your stay in Prayagraj.', 't', '2026-12-12 17:43:27.59108', '2026-12-12 17:43:27.59108'),
('5', 'Delhi to Mathura Vrindavan', 'delhi-to-mathura-vrindavan', '/uploads/1797077764726-931537646.jpg', E'Explore the divine land of Lord Krishna with Harshu Tour and Travels. Our Delhi to Mathura Vrindavan route is perfect for devotees and families who wish to visit the sacred temples and experience the spiritual atmosphere of Uttar Pradesh.\n\nVisit Shri Krishna Janmabhoomi, Banke Bihari Temple, Prem Mandir, ISKCON Temple and other famous attractions. Travel comfortably with your loved ones and enjoy a memorable religious tour with convenient taxi services.', 't', '2026-12-12 17:46:07.528249', '2026-12-12 17:46:07.528249'),
('6', 'Delhi to Haridwar', 'delhi-to-haridwar', '/uploads/1797077839050-947329689.jpg', E'Discover the spiritual beauty of Haridwar with Harshu Tour and Travels. Situated on the banks of the holy River Ganga, Haridwar is one of India''s most popular pilgrimage destinations. Visit Har Ki Pauri, Mansa Devi Temple and Chandi Devi Temple while enjoying the peaceful atmosphere of this sacred city.\n\nOur Delhi to Haridwar taxi service is suitable for families, senior citizens and group travellers. Enjoy a comfortable road trip with flexible travel arrangements and convenient pickup and drop-off facilities.', 't', '2026-12-12 17:47:21.666891', '2026-12-12 17:47:21.666891'),
('7', 'Delhi to Rishikesh', 'delhi-to-rishikesh', '/uploads/1797077954868-572304673.jpg', E'Enjoy a refreshing journey from Delhi to Rishikesh with Harshu Tour and Travels. Known as the Yoga Capital of the World, Rishikesh offers a wonderful combination of spirituality, adventure and natural beauty. Explore the beautiful Ganga riverbanks, famous suspension bridges, peaceful ashrams and scenic surroundings.\nWhether you are planning a relaxing family holiday, a spiritual visit or an adventure trip, our taxi service helps make your journey convenient. Enjoy your trip with comfortable vehicles and professional drivers.', 't', '2026-12-12 17:49:37.100042', '2026-12-12 17:49:37.100042'),
('8', 'Delhi to Jaipur', 'delhi-to-jaipur', '/uploads/1797078082100-738254412.jpg', E'Discover the royal charm of Jaipur with Harshu Tour and Travels. Known as the Pink City, Jaipur is famous for its magnificent forts, beautiful palaces, traditional markets and rich Rajasthani culture. Explore Amber Fort, Hawa Mahal, City Palace and Jantar Mantar during your visit.\nOur Delhi to Jaipur taxi service is ideal for family holidays, business trips and weekend getaways. Enjoy a convenient road journey with comfortable vehicles, flexible pickup options and professional driving services.', 't', '2026-12-12 17:51:28.068092', '2026-12-12 17:51:28.068092'),
('9', 'Delhi to Agra', 'delhi-to-agra', '/uploads/1797078232868-420994553.jpg', E'Experience the beauty and history of Agra with Harshu Tour and Travels. Home to the world-famous Taj Mahal, Agra is a perfect destination for couples, families and international travellers. Explore the magnificent Taj Mahal, Agra Fort and other historical attractions while discovering the city''s rich Mughal heritage.\n\nPlan a comfortable Delhi to Agra trip with our reliable taxi services. Whether you need a one-way cab, same-day return journey or a customised sightseeing tour, we aim to make your travel experience enjoyable.', 't', '2026-12-12 17:53:55.820594', '2026-12-12 17:53:55.820594'),
('10', 'Delhi to Amritsar', 'delhi-to-amritsar', '/uploads/1797078378112-488367518.jpg', E'Plan a memorable journey from Delhi to Amritsar with Harshu Tour and Travels. Amritsar is famous for the beautiful Golden Temple, a sacred destination known for its peaceful atmosphere and spiritual significance. Visit Jallianwala Bagh, experience the Wagah Border ceremony and explore the city''s rich Punjabi culture.\nOur Delhi to Amritsar taxi service provides a convenient travel option for families, friends and groups. Enjoy a comfortable long-distance road trip with professional drivers and flexible travel arrangements.', 't', '2026-12-12 17:56:20.557712', '2026-12-12 17:56:20.557712');


--
-- TOC entry 5071 (class 0 OID 24976)
-- Dependencies: 226
-- Data for Name: services; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.services (id, title, description, image, link, button_text, created_at, updated_at) VALUES
('1', 'Cab Booking', E'Harshu Tour and Travels offers reliable, comfortable, and affordable cab booking services to make every journey smooth and hassle-free. Whether you need a taxi for local travel, outstation trips, airport transfers, business meetings, or family vacations, we provide convenient transportation solutions according to your travel needs.\nWith a range of well-maintained vehicles, including comfortable sedans, spacious SUVs, and family-friendly cabs, we make it easy to choose the right vehicle for your journey. Our booking service allows you to select your preferred taxi based on seating capacity, vehicle type, and budget.\nAt Harshu Tour and Travels, customer comfort, safety, and satisfaction are our top priorities. We aim to provide dependable service, professional assistance, transparent pricing, and a comfortable travel experience from pickup to drop-off. Our team is always ready to help you plan your journey with ease.', '/uploads/1796897680363-43142134.webp', '', 'Book Now', '2026-12-10 15:44:40.432596', '2026-12-12 13:17:00.810359'),
('2', 'One Way Cab Service', E'Harshu Tour and Travels offers reliable and affordable One Way Cab services for customers who need to travel from one city to another without booking a return journey. Whether you are travelling for business, a family visit, personal work, or a holiday, our one-way taxi service provides a convenient and comfortable travel experience at competitive prices.\n\nWe provide a range of well-maintained vehicles to suit your travel requirements, including comfortable sedans and spacious SUVs. You can select a cab according to your group size, seating capacity, and budget. Our aim is to make every journey smooth, convenient, and hassle-free.\n\nWith Harshu Tour and Travels, you can enjoy a simple booking process, professional assistance, and dependable cab service. Our one-way booking option helps you avoid paying for an unnecessary return trip, making it a practical choice for customers travelling to different destinations.\n\nBook your One Way Cab with Harshu Tour and Travels by sharing your pickup location, destination, travel date, and preferred vehicle. Our team will assist you with the booking details and help make your journey safe, comfortable, and memorable.', '/uploads/1796983457852-6338216.webp', '', 'Book Now', '2026-12-10 15:46:02.416714', '2026-12-11 15:36:59.323967'),
('3', 'Airport Cab Service', E'Harshu Tour and Travels provides reliable, comfortable, and affordable Airport Cab Services for convenient transfers to and from the airport. Whether you need a pickup after arriving at the airport or a drop-off for your upcoming flight, we help make your journey smooth, timely, and hassle-free.\n\nWe offer a range of well-maintained vehicles, including sedans and spacious SUVs, to suit individual travellers, families, and groups. You can choose a cab based on your seating requirements, vehicle preference, and budget. Our service is designed to make airport transportation comfortable and convenient.\n\nAt Harshu Tour and Travels, customer comfort, safety, and punctuality are our priorities. Our team assists you with your booking requirements and helps arrange a suitable vehicle for your airport transfer. We aim to provide a dependable travel experience so you can focus on your journey without worrying about transportation.\n\nBooking an airport cab is simple. Just share your pickup or drop-off location, flight schedule, travel date, and preferred vehicle with Harshu Tour and Travels. Contact us today to book your airport taxi and enjoy a comfortable and convenient transfer.', '/uploads/1796983605560-417743104.webp', '', 'Book Now', '2026-12-11 15:36:45.621368', '2026-12-11 15:37:09.335997'),
('4', 'Online Cab Booking', E'Harshu Tour and Travels makes booking a cab easy and convenient with our Online Cab Booking service. Whether you need a taxi for local travel, an outstation journey, an airport transfer, or a family trip, you can easily enquire about and book a suitable cab from the comfort of your home.\n\nWe offer a variety of well-maintained vehicles, including sedans and spacious SUVs, to meet different travel needs and budgets. You can choose your preferred vehicle based on the number of passengers, seating capacity, destination, and journey requirements. Our goal is to provide a comfortable and hassle-free travel experience for every customer.\n\nWith Harshu Tour and Travels, you receive booking assistance and dependable customer support throughout the process. Simply provide your pickup location, destination, travel date, preferred pickup time, and vehicle choice. Our team will help you with the available cab options and booking details.\n\nChoose Harshu Tour and Travels for a convenient online cab booking experience. Contact us today to plan your journey and book a suitable taxi for your travel needs. We look forward to making your trip comfortable, smooth, and enjoyable.', '/uploads/1796983733781-665296883.jpg', '', 'Book Now', '2026-12-11 15:38:53.872019', '2026-12-11 15:38:53.872019');


--
-- TOC entry 5078 (class 0 OID 25054)
-- Dependencies: 233
-- Data for Name: services_settings; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.services_settings (id, section_heading, section_description, updated_at) VALUES
('1', 'our services', 'services', '2026-12-10 15:44:19.989379');


--
-- TOC entry 5066 (class 0 OID 24928)
-- Dependencies: 221
-- Data for Name: site_hero; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.site_hero (id, subtitle, heading, description, background_image, primary_button_text, booking_title, updated_at) VALUES
('1', '', '', '', '', '', '', '2026-12-10 13:15:46.164771');


--
-- TOC entry 5073 (class 0 OID 24992)
-- Dependencies: 228
-- Data for Name: taxis; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.taxis (id, name, category, description, image, link, button_text, created_at, updated_at, one_way_price, round_trip_price, driver_charge, vehicle_type, seat_capacity) VALUES
('2', 'Innova', '', E'Harshu Tour and Travels offers a comfortable and reliable Innova taxi service for local trips, outstation journeys, family vacations, and business travel. The Toyota Innova is a spacious and comfortable vehicle, making it a great choice for families and groups who need extra seating and luggage space.\n\nOur Innova cab service is designed to make every journey smooth and convenient. Whether you are travelling for a one-way trip or a round trip, we aim to provide a dependable travel experience with professional assistance and affordable pricing. Book your Innova with Harshu Tour and Travels for a comfortable journey.', '/uploads/1796984738410-366584494.webp', '', 'Book This Taxi', '2026-12-11 15:55:38.582625', '2026-12-11 15:55:38.582625', '10.00', '12.00', '300.00', 'AC', '6+1'),
('1', 'Maruti Suzuki Dzire', '', E'Harshu Tour and Travels offers a comfortable, affordable, and reliable Maruti Suzuki Dzire taxi service for local travel, outstation trips, airport transfers, and business journeys. The Dzire is a great choice for individuals, couples, and small families looking for a comfortable sedan with good luggage space.\n\nOur Dzire cab service is suitable for both one-way and round-trip journeys. We focus on providing a smooth and convenient travel experience with well-maintained vehicles and professional assistance. Whether you are planning a short city ride or a long-distance trip, choose Harshu Tour and Travels for a hassle-free journey.', '/uploads/1796984976787-218883492.png', '', 'Book Now', '2026-12-10 16:57:51.096732', '2026-12-11 15:59:36.848725', '12.00', '10.00', '300.00', 'AC', '4+1'),
('3', 'Toyota Innova', '', E'Harshu Tour and Travels provides a comfortable and reliable Toyota Innova taxi service for family trips, outstation journeys, airport transfers, and business travel. The Toyota Innova is a spacious vehicle with comfortable seating and ample luggage space, making it an excellent choice for families and groups.\n\nOur Toyota Innova cab service is ideal for both one-way and round-trip travel. With a focus on comfort, convenience, and dependable service, we aim to make every journey smooth and hassle-free. Choose Harshu Tour and Travels for your next trip and enjoy a comfortable travel experience.', '/uploads/1796985275245-954836079.png', '', 'Book Now', '2026-12-11 16:04:35.323766', '2026-12-11 16:04:35.323766', '12.00', '10.00', '299.87', 'AC', '6+1'),
('4', 'Honda Amaze', '', E'Harshu Tour and Travels offers a comfortable, affordable, and reliable Honda Amaze taxi service for local travel, outstation trips, airport transfers, and business journeys. The Honda Amaze is a stylish and spacious sedan, making it a suitable choice for individuals, couples, and small families looking for a comfortable ride.\n\nOur Honda Amaze cab service is available for one-way and round-trip journeys. With comfortable seating, good luggage space, and well-maintained vehicles, we aim to make every trip smooth and hassle-free. Choose Harshu Tour and Travels for convenient and dependable taxi services at competitive prices.', '/uploads/1796985498435-808431507.webp', '/booking', 'Book This Taxi', '2026-12-11 16:08:18.596871', '2026-12-11 16:08:18.596871', '12.00', '10.00', '300.00', 'AC', '4+1');


--
-- TOC entry 5074 (class 0 OID 25008)
-- Dependencies: 229
-- Data for Name: testimonial_settings; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.testimonial_settings (id, heading, updated_at) VALUES
('1', '', '2026-12-10 13:19:03.495831');


--
-- TOC entry 5076 (class 0 OID 25017)
-- Dependencies: 231
-- Data for Name: testimonials; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.testimonials (id, name, location, review, image, rating, created_at, updated_at) VALUES
('1', 'Rahul Sharma', 'Noida', '"Had a wonderful experience with Harshu Tour and Travels. The booking process was simple, and the overall journey was comfortable and convenient. Highly recommended for local and outstation travel."', '/uploads/1796967584035-171569499.png', '5', '2026-12-11 11:05:59.085404', '2026-12-11 11:10:39.752848'),
('2', 'Priya Verma', 'Delhi', '"Excellent travel service! We booked a taxi for a family trip, and everything went smoothly. The service was professional, and we had a pleasant travel experience. Will definitely choose them again."', '/uploads/1796967679609-103346032.png', '5', '2026-12-11 11:11:22.437888', '2026-12-11 11:11:22.437888'),
('3', 'Amit Kumar', 'Greater Noida', '"Very good taxi service with an easy booking process. I used their service for an outstation trip and was happy with the overall experience. Great option for comfortable travel."', '/uploads/1796967722159-730495875.png', '5', '2026-12-11 11:12:05.516631', '2026-12-11 11:12:05.516631'),
('4', 'Neha Singh', 'Neha Singh', '"Really satisfied with their service. The team was helpful and responsive throughout the booking process. It made our journey convenient and stress-free. Thank you, Harshu Tour and Travels!"', '/uploads/1796967768662-581855680.png', '5', '2026-12-11 11:12:51.107231', '2026-12-11 11:12:51.107231');


--
-- TOC entry 5096 (class 0 OID 0)
-- Dependencies: 217
-- Name: admin_users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.admin_users_id_seq', 1, true);


--
-- TOC entry 5097 (class 0 OID 0)
-- Dependencies: 222
-- Name: banners_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.banners_id_seq', 2, true);


--
-- TOC entry 5098 (class 0 OID 0)
-- Dependencies: 219
-- Name: bookings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bookings_id_seq', 1, false);


--
-- TOC entry 5099 (class 0 OID 0)
-- Dependencies: 234
-- Name: gallery_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.gallery_id_seq', 4, true);


--
-- TOC entry 5100 (class 0 OID 0)
-- Dependencies: 236
-- Name: routes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.routes_id_seq', 10, true);


--
-- TOC entry 5101 (class 0 OID 0)
-- Dependencies: 225
-- Name: services_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.services_id_seq', 4, true);


--
-- TOC entry 5102 (class 0 OID 0)
-- Dependencies: 227
-- Name: taxis_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.taxis_id_seq', 4, true);


--
-- TOC entry 5103 (class 0 OID 0)
-- Dependencies: 230
-- Name: testimonials_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.testimonials_id_seq', 4, true);


--
-- TOC entry 4898 (class 2606 OID 24974)
-- Name: about_content about_content_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.about_content
    ADD CONSTRAINT about_content_pkey PRIMARY KEY (id);


--
-- TOC entry 4888 (class 2606 OID 24916)
-- Name: admin_users admin_users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admin_users
    ADD CONSTRAINT admin_users_email_key UNIQUE (email);


--
-- TOC entry 4890 (class 2606 OID 24914)
-- Name: admin_users admin_users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admin_users
    ADD CONSTRAINT admin_users_pkey PRIMARY KEY (id);


--
-- TOC entry 4896 (class 2606 OID 24960)
-- Name: banners banners_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.banners
    ADD CONSTRAINT banners_pkey PRIMARY KEY (id);


--
-- TOC entry 4892 (class 2606 OID 24927)
-- Name: bookings bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_pkey PRIMARY KEY (id);


--
-- TOC entry 4908 (class 2606 OID 25052)
-- Name: contact_settings contact_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.contact_settings
    ADD CONSTRAINT contact_settings_pkey PRIMARY KEY (id);


--
-- TOC entry 4912 (class 2606 OID 25082)
-- Name: gallery gallery_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gallery
    ADD CONSTRAINT gallery_pkey PRIMARY KEY (id);


--
-- TOC entry 4914 (class 2606 OID 25094)
-- Name: routes routes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.routes
    ADD CONSTRAINT routes_pkey PRIMARY KEY (id);


--
-- TOC entry 4916 (class 2606 OID 25096)
-- Name: routes routes_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.routes
    ADD CONSTRAINT routes_slug_key UNIQUE (slug);


--
-- TOC entry 4900 (class 2606 OID 24990)
-- Name: services services_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.services
    ADD CONSTRAINT services_pkey PRIMARY KEY (id);


--
-- TOC entry 4910 (class 2606 OID 25064)
-- Name: services_settings services_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.services_settings
    ADD CONSTRAINT services_settings_pkey PRIMARY KEY (id);


--
-- TOC entry 4894 (class 2606 OID 24942)
-- Name: site_hero site_hero_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.site_hero
    ADD CONSTRAINT site_hero_pkey PRIMARY KEY (id);


--
-- TOC entry 4902 (class 2606 OID 25007)
-- Name: taxis taxis_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.taxis
    ADD CONSTRAINT taxis_pkey PRIMARY KEY (id);


--
-- TOC entry 4904 (class 2606 OID 25015)
-- Name: testimonial_settings testimonial_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.testimonial_settings
    ADD CONSTRAINT testimonial_settings_pkey PRIMARY KEY (id);


--
-- TOC entry 4906 (class 2606 OID 25031)
-- Name: testimonials testimonials_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.testimonials
    ADD CONSTRAINT testimonials_pkey PRIMARY KEY (id);


-- Completed on 2026-12-12 18:33:51

--
-- PostgreSQL database dump complete
--


