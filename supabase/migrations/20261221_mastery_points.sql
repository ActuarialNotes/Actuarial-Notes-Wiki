-- A concept's level is counted in points (docs/concept-learning-progression.md,
-- "Points"): 1 point reaches Level 1, 2 reach Level 2, 3 reach Level 3. A right
-- answer adds a full point to the concepts it mainly tests or that the reader
-- chose to practise, and half a point to the rest of its tags. One level a day:
-- `level_up_at` is when the concept last moved up, so points past the day's
-- level carry over to the next day.

alter table public.concept_mastery
  add column if not exists points numeric not null default 0,
  add column if not exists level_up_at timestamptz;

-- Every record starts at its level's floor, or its right answers if more.
update public.concept_mastery
set points = case
  when state in ('new', 'forgotten') then 0
  when state = 'level1' then least(3, greatest(1, correct_count))
  when state = 'level2' then least(3, greatest(2, correct_count))
  else 3
end
where points = 0;
