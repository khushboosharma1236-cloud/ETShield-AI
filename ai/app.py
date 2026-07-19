from fastapi import FastAPI, UploadFile, File
import whisper
import shutil
import os

app = FastAPI()

model = whisper.load_model("base")

@app.post("/transcribe")
async def transcribe(audio: UploadFile = File(...)):
    file_path = audio.filename

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(audio.file, buffer)

    result = model.transcribe(file_path)

    os.remove(file_path)

    return {
        "text": result["text"]
    }