class Note < ApplicationRecord
  belongs_to :shift     # belongs_to :post yerine belongs_to :book
  belongs_to :user
end