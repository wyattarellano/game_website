from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import Literal

app = FastAPI()


class Result(BaseModel):
    game: Literal["tic-tac-toe", "snake"]
    result: Literal["X", "O", "draw"]


results: list[Result] = []


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/results")
def game_results():
    return results


@app.post("/api/results")
def add_result(result: Result):
    results.append(result)
    return result


app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")
