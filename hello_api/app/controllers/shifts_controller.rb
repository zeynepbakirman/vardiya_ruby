class ShiftsController < ApplicationController
  # BEFORE_ACTION: Sadece show, update ve destroy çalışmadan önce set_shift metodunu çağır.
  # Hata bundan kaynaklanıyor! Bu metotlar olmadan Rails hata verir.
  before_action :set_shift, only: [:show, :update, :destroy] 

  # GET /shifts (INDEX - Listeleme)
  def index
    @shifts = Shift.all 
    render json: @shifts
  end

  # ❗️ GET /shifts/1 (SHOW - Tek Kayıt) - BU EKSİKTİ ❗️
  def show
    render json: @shift
  end

  # POST /shifts (CREATE - Oluşturma) - BU ZATEN VARDI
  def create
    @shift = Shift.new(shift_params)

    if @shift.save
      # ❗️ DÜZELTME BURADA: 
      # API standardı olan 201 Created döndürülür, location yerine sadece @shift döndürülür.
      render json: @shift, status: :created 
    else
      render json: @shift.errors, status: :unprocessable_entity
    end
  end

  # ❗️ PUT/PATCH /shifts/1 (UPDATE - Güncelleme) - BU EKSİKTİ ❗️
  def update
    if @shift.update(shift_params)
      render json: @shift
    else
      render json: @shift.errors, status: :unprocessable_entity
    end
  end

  # ❗️ DELETE /shifts/1 (DESTROY - Silme) - BU EKSİKTİ ❗️
  def destroy
    @shift.destroy
    head :no_content
  end

  private
    # Metot tanımlanmış, ancak çağrıldığı yerler eksikti.
    def set_shift
      @shift = Shift.find(params[:id]) 
    end

    def shift_params
      params.require(:shift).permit(:title, :content, :user_id) 
    end
end