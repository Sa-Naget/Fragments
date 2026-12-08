USE fragments;

-- universes
INSERT INTO aus (id, slug, title, description, cover_image, created_at) VALUES ('895e9f14-db36-44b8-9681-b5d98d8ea9f7', 'what-ifs-au', 'What Ifs', 'A snippet of what life would be like if the characters didn\'t die.', NULL, '2026-08-16T06:27:22.65329+00:00');
INSERT INTO aus (id, slug, title, description, cover_image, created_at) VALUES ('8b31923e-9c16-41dd-82ad-b66bb8265b00', 'original-dimension', 'Original Dimension', 'Our real life', NULL, '2026-08-21T07:54:30.252882+00:00');

-- characters
INSERT INTO characters (id, slug, name, short_bio, tags, avatar, generation, fate_number, family_name, branding, status, age, birthplace, current_residence, hair_color, highlight, eye_color, height, skills, tools, created_at) VALUES ('b494acdf-7781-4e37-a340-b17c1965d895', 'magnum-harvey-viper', 'Magnum Harvey Viper', 'Born with the name Harvey and live with the name Magnum. The representative of Viper on The Court of the Damned and The Government ', '["Representative"]', NULL, '10', '081322-0110', 'Viper', 'Viper-On', 'Alive', '44', 'City of Vetrinka', 'Viper\'s Manor', 'Blonde', 'Branding', 'Heterochromia (Cyan x Chartreuse)', '173 cm', '["Blessing of", "Celestial Route", "Blessing of Vidhika", "Blessing of Shamarke"]', '["Vectrum", "Sun Dagger"]', '2026-08-16T06:27:22.65329+00:00');
INSERT INTO characters (id, slug, name, short_bio, tags, avatar, generation, fate_number, family_name, branding, status, age, birthplace, current_residence, hair_color, highlight, eye_color, height, skills, tools, created_at) VALUES ('9630d48a-8925-45ad-bbf1-bf35a8391044', 'starlight-regal', 'Star Light Regal', 'Usually called Star. The oldest son of Columbus Regal (father) and Rosetta Athe (mother). Has a surprisingly close relationship with Harvey Viper.', '["10G", "bright", "cheerful", "responsible", "main character"]', NULL, '10', '181219-0110', 'Regal', 'Viper\'s', 'Alive', '23', 'Village of Reksana', 'Pyha Mountain', 'Lapis Blue', 'Branding', 'Unknown', '184 cm', '["Eyes of the Sun", "Eyes of the Moon"]', '["Gate Target"]', '2026-08-16T06:27:22.65329+00:00');
INSERT INTO characters (id, slug, name, short_bio, tags, avatar, generation, fate_number, family_name, branding, status, age, birthplace, current_residence, hair_color, highlight, eye_color, height, skills, tools, created_at) VALUES ('55cda8ef-0d29-488c-9f73-db2ad520fa78', 'alsa-sabichka', 'Alsa Alas Sabichka', NULL, NULL, NULL, '11', '020012-2123', 'Sabichka', 'Sabichka\'s', 'Alive', '18', 'City of Bachira', 'St. Vensan', 'Ruby Red', 'Vectrum', 'Ruby Red', '165 cm', NULL, NULL, '2026-08-21T07:53:29.596662+00:00');

-- posts
INSERT INTO posts (id, au_id, type, date, title, content, source_link, created_at) VALUES ('1e2fd998-9556-4ace-8617-6107b9e548d8', '895e9f14-db36-44b8-9681-b5d98d8ea9f7', 'text', '2026-07-30', 'Why did Ame and his siblings not stay under the same roof as Dea?', 'The main reason Ame refused when Dea offered to take them in was because he knew the emotional pain and burden that would leave Dea later on.

Ame noticed since a long time ago that he looks quite similar to his mother, Aspella, and he also knows that Dea blames herself for her death.

With that knowledge in mind, he knows that if he and Dea were to live under the same roof, the emotional pain Dea would have to carry would be unbearable — hence why he refused strongly to the idea of him, Ashi, and Aspen living with her.

They ended up agreeing on Dea and Xion sending food and money occasionally to them.', 'https://whatsapp.com/channel/0029VawfD2YD8SE6gXyhad3y/1126', '2026-08-16T06:27:22.65329+00:00');
INSERT INTO posts (id, au_id, type, date, title, content, source_link, created_at) VALUES ('f737c65d-ea7b-4e5a-addf-4946b082fdee', '895e9f14-db36-44b8-9681-b5d98d8ea9f7', 'screenshot', '2026-08-06', 'Asal Usul Nama (Origin of the Name)', 'Asal Usul Nama (Origin of the Name) — a chat snippet where Sunshine jokes about baby names before landing on \'Starlight\', inspired by a conversation about naming him after the sun and moon.', 'https://whatsapp.com/channel/0029VawfD2YD8SE6gXyhad3y/REPLACE_WITH_REAL_MESSAGE_ID', '2026-08-16T06:27:22.65329+00:00');

-- character_aus
INSERT INTO character_aus (character_id, au_id) VALUES ('b494acdf-7781-4e37-a340-b17c1965d895', '895e9f14-db36-44b8-9681-b5d98d8ea9f7');
INSERT INTO character_aus (character_id, au_id) VALUES ('b494acdf-7781-4e37-a340-b17c1965d895', '8b31923e-9c16-41dd-82ad-b66bb8265b00');
INSERT INTO character_aus (character_id, au_id) VALUES ('9630d48a-8925-45ad-bbf1-bf35a8391044', '895e9f14-db36-44b8-9681-b5d98d8ea9f7');
INSERT INTO character_aus (character_id, au_id) VALUES ('9630d48a-8925-45ad-bbf1-bf35a8391044', '8b31923e-9c16-41dd-82ad-b66bb8265b00');
INSERT INTO character_aus (character_id, au_id) VALUES ('55cda8ef-0d29-488c-9f73-db2ad520fa78', '8b31923e-9c16-41dd-82ad-b66bb8265b00');
