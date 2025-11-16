import { Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FooterComponent } from "../../components/footer/footer.component";
import { HeaderComponent } from "../../components/header/header.component";
import { NavbarComponent } from "../../components/navbar/navbar.component";
// import { SidebarComponent } from "../../components/sidebar/sidebar.component";
import { SidebarAberturaComponent } from "../../components/sidebar-abertura/sidebar-abertura.component";

@Component({
  selector: 'app-abertura',
  imports: [RouterModule, HeaderComponent, NavbarComponent,  FooterComponent, SidebarAberturaComponent],
  templateUrl: './abertura.component.html',
  styleUrl: './abertura.component.scss'
})

export class AberturaComponent {

}
