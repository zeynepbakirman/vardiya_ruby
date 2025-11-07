class RenameModelsToShifts < ActiveRecord::Migration[7.0]
  def change
    # Önceki başarılı migration'dan kalan 'books' tablosundan başlıyoruz.
    # books -> shifts
    rename_table :books, :shifts 
    
    # comments tablosundaki sütunu değiştir: book_id -> shift_id
    rename_column :comments, :book_id, :shift_id 
    
    # book_tags tablosundaki sütunu değiştir: book_id -> shift_id
    rename_column :book_tags, :book_id, :shift_id 
    
    # book_tags tablosunun adını değiştir: book_tags -> shift_departments
    rename_table :book_tags, :shift_departments 
  end
end