import unittest

from pydantic import ValidationError

from app.schemas.todo import TodoCreate, TodoUpdate


class TodoTitleValidationTests(unittest.TestCase):
    def test_titles_within_database_limit_are_preserved(self):
        for schema in (TodoCreate, TodoUpdate):
            for title in ("", "a", "a" * 254, "a" * 255, "\U0001F600" * 255, "  Task  "):
                with self.subTest(schema=schema.__name__, length=len(title)):
                    self.assertEqual(schema(title=title).title, title)

    def test_oversized_titles_are_rejected(self):
        for schema in (TodoCreate, TodoUpdate):
            for title in ("a" * 256, "a" * 1000, "\U0001F600" * 256):
                with self.subTest(schema=schema.__name__, length=len(title)):
                    with self.assertRaises(ValidationError) as raised:
                        schema(title=title)
                    error = raised.exception.errors()[0]
                    self.assertEqual(error["loc"], ("title",))
                    self.assertEqual(error["type"], "string_too_long")
                    self.assertEqual(error["ctx"]["max_length"], 255)

    def test_non_string_titles_are_rejected(self):
        for schema in (TodoCreate, TodoUpdate):
            for title in (123, [], {}):
                with self.subTest(schema=schema.__name__, title=title):
                    with self.assertRaises(ValidationError):
                        schema(title=title)

    def test_create_still_requires_a_non_null_title(self):
        for payload in ({}, {"title": None}):
            with self.subTest(payload=payload):
                with self.assertRaises(ValidationError):
                    TodoCreate(**payload)

    def test_partial_updates_preserve_omitted_fields_and_false(self):
        for payload in (
            {},
            {"description": "Details"},
            {"description": None},
            {"is_completed": False},
            {"title": None},
        ):
            with self.subTest(payload=payload):
                self.assertEqual(
                    TodoUpdate(**payload).model_dump(exclude_unset=True), payload
                )

    def test_create_preserves_other_fields_and_defaults(self):
        todo = TodoCreate(title="Task", description="Details", is_completed=True)
        self.assertEqual(
            todo.model_dump(),
            {"title": "Task", "description": "Details", "is_completed": True},
        )
        defaults = TodoCreate(title="Task")
        self.assertIsNone(defaults.description)
        self.assertFalse(defaults.is_completed)


if __name__ == "__main__":
    unittest.main()
