@echo off
cd /d "%~dp0"
cd backend

call virt-env\Scripts\activate
uvicorn main:app --reload --port 3002

pause