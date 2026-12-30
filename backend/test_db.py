
from sqlalchemy import text

from database import engine

try:
    with engine.connect() as connection:

        result = connection.execute(
            text("SELECT version();")
        )

        print("Database Connected Successfully!")

        print(result.scalar())

except Exception as error:

    print("Database Connection Failed!")

    print(error)
