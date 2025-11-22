Rails.application.routes.draw do
  resources :appointments
  resources :doctors do
    collection do
      get 'available'  # /doctors/available yolu için rota
    end
  end
end