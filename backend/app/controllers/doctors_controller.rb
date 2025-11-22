class DoctorsController < ApplicationController
  before_action :set_doctor, only: %i[ show update destroy ]

  # GET /doctors
  def index
    @doctors = Doctor.all

    render json: @doctors
  end

  # GET /doctors/available
  def available
    # Sadece müsait olan (is_available: true) doktorları getir
    @doctors = Doctor.where(is_available: true)
    render json: @doctors
  end

  # GET /doctors/1
  def show
    render json: @doctor
  end

  # POST /doctors
  def create
    @doctor = Doctor.new(doctor_params)

    if @doctor.save
      render json: @doctor, status: :created, location: @doctor
    else
      render json: @doctor.errors, status: :unprocessable_content
    end
  end

  # PATCH/PUT /doctors/1
  def update
    if @doctor.update(doctor_params)
      render json: @doctor
    else
      render json: @doctor.errors, status: :unprocessable_content
    end
  end

  # DELETE /doctors/1
  def destroy
    @doctor.destroy!
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_doctor
      @doctor = Doctor.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def doctor_params
      params.expect(doctor: [ :name, :branch, :is_available, :color ])
    end
end
