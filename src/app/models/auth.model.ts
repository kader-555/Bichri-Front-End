//  POST /accounts/login  body.
export interface LoginRequest {
    username : string;  
    password  : string; 
}

// POST /accounts/register/ body.
export interface RegisterRequest {
    username : string ; 
    email : string ; 
    password : string ; 
    first_name?: string ; 
    last_name?: string ; 
    phone_number?: string | null ; 
    whatsapp_number?: string | null; 
}

// SimpleJWT login response.
export interface TokenPair {
    access : string ; 
    refresh : string ; 
}

// PATCH /accounts/me/ body (JSON). All fields are optional.
export type MeUpdate = Partial<
    Pick<Me, 'first_name' | 'last_name' | 'email' | 'phone_number' | 'whatsapp_number'>
>;

// POST /accounts/me/password/ body.
export interface ChangePasswordRequest {
    old_password: string;
    new_password: string;
}

// MeSerializer response : GET/PATCH /accounts/me/.
export interface Me {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string | null;
  whatsapp_number: string | null;
  date_joined: string;
  image: string | null;
  /** Total likes on all of the user's products. */
  likes_received: number;
}