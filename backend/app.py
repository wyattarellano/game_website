from typing import Literal
import sqlite3
from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

app = FastAPI()
Path("backend/database").mkdir(exist_ok=True)
connection = sqlite3.connect("backend/database/results.db", check_same_thread=False)
connection.execute("CREATE TABLE IF NOT EXISTS results (game TEXT, result TEXT)")


class Result(BaseModel):
    game: Literal["tic-tac-toe", "snake"]
    result: Literal["X", "O", "draw"]


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/results")
def game_results():
    rows = connection.execute("SELECT game, result FROM results").fetchall()
    return [Result(game=game, result=result) for game, result in rows]


@app.post("/api/results")
def add_result(result: Result):
    connection.execute(
        "INSERT INTO results (game, result) VALUES (?, ?)", (result.game, result.result)
    )
    connection.commit()
    return result


app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")
