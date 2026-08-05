# Revision identifiers for Alembic baseline.
revision = "0001_employees"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Tables are created via SQLAlchemy metadata for this assessment.
    # Keep a no-op baseline so Alembic is wired for future changes.
    pass


def downgrade() -> None:
    pass
