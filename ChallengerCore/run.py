import uvicorn
import sys
import os

if __name__ == "__main__":
    # Add the current directory to the system path so Python can find the modules
    sys.path.append(os.path.dirname(os.path.abspath(__file__)))
    
    # We point directly to 'routes.main' since we are running from inside the Core
    uvicorn.run("routes.main:app", host="127.0.0.1", port=8000, reload=True)
