import React from 'react'
import { useAppDispatch } from '../../redux/hooks';
import { openSnackbar } from '../../redux/features/snackbar/snackbarSlice';

export default function LoginPage() {
  const dispatch = useAppDispatch();
  return (
    <div>LoginPage

      <button onClick={() => dispatch(openSnackbar({ message: "Login successful", severity: "success" })) }>Login</button>
    </div>
  )
}
