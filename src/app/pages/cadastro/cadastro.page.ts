import { Component, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonContent, IonButton, IonInput, IonItem, IonLabel, IonIcon, IonText, IonSelect, IonSelectOption, IonAvatar } from '@ionic/angular/standalone';
import { RouterLink, Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { eye, eyeOff, camera, personCircle } from 'ionicons/icons';

// Firebase
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonContent, IonButton, IonInput, IonItem, IonLabel,
    IonIcon, IonText, RouterLink, IonSelect, IonSelectOption, IonAvatar
  ]
})
export class CadastroPage {
  cadastroForm: FormGroup;
  showPassword = false;
  fotoPreview: string | null = null;

  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private firestore: Firestore  // Injetado!
  ) {
    addIcons({ eye, eyeOff, camera, personCircle });

    this.cadastroForm = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      nivel: ['intermediario', Validators.required],
      praiaFavorita: ['']
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => this.fotoPreview = reader.result as string;
      reader.readAsDataURL(file);
    }
  }

  async onSubmit() {
    if (this.cadastroForm.valid) {
      try {
        const dadosCadastro = {
          ...this.cadastroForm.value,
          foto: this.fotoPreview || null,
          criadoEm: new Date()
        };

        // Não salva a senha no Firestore
        delete dadosCadastro.senha;

        const col = collection(this.firestore, 'usuarios');
        await addDoc(col, dadosCadastro);

        console.log('Cadastro salvo!', dadosCadastro);
        alert('Cadastro realizado com sucesso!');

        this.router.navigate(['/home']);
      } catch (error) {
        console.error('Erro ao salvar:', error);
        alert('Erro ao salvar. Tente novamente.');
      }
    } else {
      alert('Preencha todos os campos obrigatórios corretamente.');
      this.cadastroForm.markAllAsTouched();
    }
  }
}