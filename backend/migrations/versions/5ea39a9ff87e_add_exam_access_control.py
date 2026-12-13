
"""add exam access control

Revision ID: 5ea39a9ff87e
Revises: 7cb210b67653
Create Date: 2026-12-13
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '5ea39a9ff87e'
down_revision: Union[str, Sequence[str], None] = '7cb210b67653'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Existing assignments remain accessible.
    op.add_column(
        'exam_class_subject_assignments',
        sa.Column(
            'is_access_enabled',
            sa.Boolean(),
            nullable=False,
            server_default=sa.true(),
        ),
    )

    # New assignments will be locked by default.
    op.alter_column(
        'exam_class_subject_assignments',
        'is_access_enabled',
        existing_type=sa.Boolean(),
        server_default=sa.false(),
    )


def downgrade() -> None:
    op.drop_column(
        'exam_class_subject_assignments',
        'is_access_enabled',
    )
