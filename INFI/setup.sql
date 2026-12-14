-- DDL
drop database if exists test2;
create database test2;
use test2;

CREATE TABLE artists (
    artist_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    bio TEXT
);

CREATE TABLE albums (
    album_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    release_year INT,
    artist_id INT NOT NULL,
    CONSTRAINT fk_artist FOREIGN KEY(artist_id) REFERENCES artists(artist_id) ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE tracks (
    track_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    duration_seconds INT NOT NULL,
    album_id INT NOT NULL,
    CONSTRAINT fk_album FOREIGN KEY(album_id) REFERENCES albums(album_id) ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    subscription_plan VARCHAR(50) DEFAULT 'free'
);

CREATE TABLE play_history (
    play_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    track_id INT NOT NULL,
    played_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_track FOREIGN KEY(track_id) REFERENCES tracks(track_id) ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE user_follows_artist (
    user_id INT NOT NULL,
    artist_id INT NOT NULL,
    followed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, artist_id),
    CONSTRAINT fk_follow_user FOREIGN KEY(user_id) REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_follow_artist FOREIGN KEY(artist_id) REFERENCES artists(artist_id) ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE subscription_audit (
    audit_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    old_plan VARCHAR(50),
    new_plan VARCHAR(50),
    changed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    changed_by VARCHAR(100),
    CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Testdaten

INSERT INTO artists (artist_id, name, bio) VALUES
(1, 'Daft Punk', 'Französisches Duo für elektronische Musik.'),
(2, 'Pink Floyd', 'Britische Rockband, gegründet 1965.'),
(3, 'Dua Lipa', 'Britisch-albanische Pop-Sängerin.'),
(4, 'Unbekannter Indie-Künstler', NULL);

INSERT INTO albums (album_id, title, release_year, artist_id) VALUES
(1, 'Homework', 1997, 1),
(2, 'Discovery', 2001, 1),
(3, 'Random Access Memories', 2013, 1),
(4, 'The Dark Side of the Moon', 1973, 2),
(5, 'Future Nostalgia', 2020, 3);

INSERT INTO tracks (track_id, title, duration_seconds, album_id) VALUES
(1, 'One More Time', 320, 2),
(2, 'Digital Love', 298, 2),
(3, 'Get Lucky', 248, 3),
(4, 'Money', 382, 4),
(5, 'Don''t Start Now', 183, 5),
(6, 'Intro (Unplayed)', 45, 1);

INSERT INTO users (user_id, username, email, subscription_plan) VALUES
(1, 'alex99', 'alex@example.com', 'premium'),
(2, 'sarah_m', 'sarah@example.com', 'free'),
(3, 'music_lover', 'lover@example.com', 'premium'),
(4, 'ghost_user', 'ghost@example.com', 'free');

INSERT INTO play_history (user_id, track_id, played_at) VALUES
(1, 1, '2026-08-10 10:15:00'),
(2, 2, '2026-08-10 11:20:00'),
(3, 3, '2026-08-11 14:05:00'),
(1, 4, '2026-08-12 09:00:00'),
(2, 5, '2026-08-12 18:30:00'),
(1, 4, '2026-08-13 07:15:00');

INSERT INTO user_follows_artist (user_id, artist_id) VALUES
(1, 1), (2, 1), (3, 2), (1, 3), (3, 1);

-- WHERE t.track_id > 0;
-- Teil aus Übung 10

-- Zusätzliche Spalte tracks.play_count hinzufügen
ALTER TABLE tracks ADD COLUMN play_count INT NOT NULL DEFAULT 0;

-- Initiale Counts in Tracks einfügen.
UPDATE tracks t
SET play_count = (
    SELECT COUNT(*)
    FROM play_history ph
    WHERE ph.track_id = t.track_id
)
WHERE t.track_id > 0;

-- Teil 1

delimiter //

create trigger trg_play_history_bi
before insert on play_history
for each row
begin
    declare plan varchar(50);
    declare plays_today int;

    select subscription_plan into plan
    from users
    where user_id = new.user_id;

    if plan = 'free' then
        select count(*) into plays_today
        from play_history
        where user_id = new.user_id and date(played_at) = date(new.played_at);

        if plays_today >= 3 then
            signal sqlstate '45000'
                set message_text = 'Du hast dein Tageslimit aufgebraucht.';
        end if;
    end if;
end//

delimiter ;

drop trigger if exists trg_play_history_ai;
drop trigger if exists trg_play_history_ad;

-- Teil 2

delimiter //

create trigger trg_play_history_ai
after insert on play_history
for each row
begin
	update tracks
    set play_count = play_count + 1
    where track_id = new.track_id;
end//

delimiter ; 

delimiter //

create trigger trg_play_history_ad
after delete on play_history
for each row
begin
    update tracks
    set play_count = greatest(play_count - 1, 0)
    where track_id = old.track_id;
end//

delimiter ;

-- Teil 3

drop trigger if exists trg_users_plan_audit;

delimiter //

create trigger trg_users_plan_audit
after update on users
for each row
begin
    if not (old.subscription_plan <=> new.subscription_plan) then
        insert into subscription_audit (user_id, old_plan, new_plan, changed_by)
        values (new.user_id, old.subscription_plan, new.subscription_plan, current_user());
    end if;
end//

delimiter ;


-- Teil 4

-- Test A: Free-Limit

-- Test A kein premium user
insert into play_history (user_id, track_id, played_at) values (2, 1, '2026-08-14 10:00:00');
insert into play_history (user_id, track_id, played_at) values (2, 2, '2026-08-14 11:00:00');
insert into play_history (user_id, track_id, played_at) values (2, 3, '2026-08-14 12:00:00');

-- 4. Listen macht ein error "Du hast dein Tageslimit aufgebraucht"

-- Test A premium user
insert into play_history (user_id, track_id, played_at) values (1, 1, '2026-08-14 10:00:00');
insert into play_history (user_id, track_id, played_at) values (1, 2, '2026-08-14 11:00:00');
insert into play_history (user_id, track_id, played_at) values (1, 3, '2026-08-14 12:00:00');
insert into play_history (user_id, track_id, played_at) values (1, 5, '2026-08-14 13:00:00');
insert into play_history (user_id, track_id, played_at) values (1, 5, '2026-08-14 14:00:00');

-- Test B: Delete-Konsistenz
-- play_count 2 erwartet : 4
select track_id, title, play_count 
from tracks 
where track_id = 4;

delete from play_history 
where play_id = 6;

select track_id, title, play_count 
from tracks 
where track_id = 4;

-- Test C: Bedingtes Audit
select * 
from subscription_audit; -- aktuell nix

 -- email ändernt nix daran immernoch nix
update users 
set email = 'sarah_m@gmail.com' 
where user_id = 2;
select * 
from subscription_audit; 

 -- upgrade auf permium erzeugt den eintrag
update users 
set subscription_plan = 'premium' 
where user_id = 2;
select * 
from subscription_audit; 