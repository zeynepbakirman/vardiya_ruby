class Shift < ApplicationRecord
  belongs_to :user 
  has_many :notes      # comments yerine
  has_many :shift_departments 
  has_many :departments, through: :shift_departments # departments artık tag
end