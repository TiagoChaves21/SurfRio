import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonContent, IonButton, IonInput, IonItem, IonLabel, IonIcon, IonText } from '@ionic/angular/standalone';
import { RouterLink, Router } from '@angular/router'; // <--- ADICIONOU O Router AQUI
import { addIcons } from 'ionicons';
import { eye, eyeOff, logoGoogle, logoApple } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, IonContent, IonButton, IonInput, IonItem, IonLabel, IonIcon, IonText, RouterLink]
})
export class LoginPage {
  loginForm: FormGroup;
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private router: Router  // <--- INJETOU O Router AQUI
  ) {
    addIcons({ eye, eyeOff, logoGoogle, logoApple });

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Login sucesso!', this.loginForm.value);
      this.router.navigate(['/home']); // VAI PRO HOME NA HORA!
    }
  }
}