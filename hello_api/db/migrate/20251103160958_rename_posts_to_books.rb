class RenamePostsToBooks < ActiveRecord::Migration[7.0]
  def change
    # 1. Ana tablonun adını değiştir: posts -> books
    rename_table :posts, :books
    
    # 2. comments tablosundaki sütunu değiştir: post_id -> book_id
    rename_column :comments, :post_id, :book_id
    
    # 3. post_tags tablosundaki sütunu değiştir: post_id -> book_id
    rename_column :post_tags, :post_id, :book_id
    
    # 4. post_tags tablosunun adını değiştir: post_tags -> book_tags
    rename_table :post_tags, :book_tags 
  end
end