BEGIN;

LOCK TABLE "Media", "MediaTranslation", "RankedItem" IN ACCESS EXCLUSIVE MODE;

CREATE TEMP TABLE affected_lists ON COMMIT DROP AS
SELECT DISTINCT r."listId"
FROM "RankedItem" r
JOIN "Media" m ON m.id = r."mediaId"
WHERE m."mediaType" IN ('BOOK', 'ALBUM', 'TRACK');

DELETE FROM "Media" WHERE "mediaType" IN ('BOOK', 'ALBUM', 'TRACK');

WITH positions AS (
    SELECT id, row_number() OVER (PARTITION BY "listId" ORDER BY position, id) AS rank
    FROM "RankedItem"
    JOIN affected_lists USING ("listId")
)
UPDATE "RankedItem" r SET position = p.rank
FROM positions p
WHERE r.id = p.id AND r.position <> p.rank;

ALTER TABLE "MediaTranslation"
    DROP CONSTRAINT "MediaTranslation_mediaId_mediaType_fkey",
    DROP CONSTRAINT "MediaTranslation_supported_media_type";

ALTER TYPE "MediaType" RENAME TO "MediaType_old";
CREATE TYPE "MediaType" AS ENUM ('MOVIE', 'TV_SHOW', 'GAME');
ALTER TABLE "Media" ALTER COLUMN "mediaType" TYPE "MediaType"
    USING "mediaType"::text::"MediaType";
ALTER TABLE "MediaTranslation" ALTER COLUMN "mediaType" TYPE "MediaType"
    USING "mediaType"::text::"MediaType";
DROP TYPE "MediaType_old";

ALTER TABLE "MediaTranslation"
    ADD CONSTRAINT "MediaTranslation_supported_media_type"
        CHECK ("mediaType" IN ('MOVIE', 'TV_SHOW')),
    ADD CONSTRAINT "MediaTranslation_mediaId_mediaType_fkey"
        FOREIGN KEY ("mediaId", "mediaType") REFERENCES "Media"("id", "mediaType")
        ON DELETE CASCADE ON UPDATE RESTRICT;

COMMIT;
