from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from src.database import get_db
import models.item as models
from pydantic import BaseModel
from typing import List

router = APIRouter()

# Pydantic models
class ItemCreate(BaseModel):
    name: str
    description: str

class Item(ItemCreate):
    id: int
    priority: str  # <--- NEW FIELD IN RESPONSE
    class Config:
        orm_mode = True

# 1. READ
@router.get("/", response_model=List[Item])
def read_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(models.Item).offset(skip).limit(limit).all()

# 2. CREATE
@router.post("/", response_model=Item)
def create_item(item: ItemCreate, db: Session = Depends(get_db)):
    # Default priority is automatically 'HIGH'
    db_item = models.Item(name=item.name, description=item.description)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

# 3. DELETE
@router.delete("/{item_id}")
def delete_item(item_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Deleted"}

# 4. UPDATE (Toggle Priority) - NEW SECTION
@router.put("/{item_id}/toggle_priority", response_model=Item)
def toggle_priority(item_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    # Flip the switch
    if db_item.priority == "HIGH":
        db_item.priority = "LOW"
    else:
        db_item.priority = "HIGH"
        
    db.commit()
    db.refresh(db_item)
    return db_item
