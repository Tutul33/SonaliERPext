import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Observable } from 'rxjs';
import { GlobalMethods } from '../models/javascriptMethods';
import { ChatMessage, FileMessage } from '../models/FIleMessage';

@Injectable({ providedIn: 'root' })
export class SignalRService {
  private hubConnection!: signalR.HubConnection;
  private isConnected = false;
  //private url:any=GlobalMethods.ApiHost();
  constructor(private http:HttpClient){

  }
  private get url(): string {
    return GlobalMethods.ApiHost();
  }
  startConnection(username: string): void {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(this.url + `chathub?username=${username}`)
      .withAutomaticReconnect()
      .build();

    this.hubConnection
      .start()
      .then(() => this.isConnected = true)
      .catch(err => console.error('SignalR Connection Error:', err));
  }

  stopConnection() {
    if (this.hubConnection) {
      this.hubConnection.stop()
        .catch(err => console.error('Error stopping SignalR connection:', err));
    }
  }

  
  onMessage(callback: (fromUser: string, message: any) => void) {
    this.hubConnection.on('ReceiveMessage', callback);
  }

  //  New method to receive files
  onFile(callback: (fromUser: string, file: any[]) => void) {
    this.hubConnection.on('ReceiveFile', callback);
  }

  onDeleteMessage(callback: (fromUser: string, file: any) => void) {
    this.hubConnection.on('MessageDeleted', callback);
  }

  onDeleteFile(callback: (fromUser: string, file: any) => void) {
    this.hubConnection.on('FileDeleted', callback);
  }

  onUpdateMessage(callback: (fromUser: string, msg: any) => void) {
    this.hubConnection.on('MessageUpdated', callback);
  }

  onActiveUsers(callback: (users: string[]) => void) {
    this.hubConnection.on('ActiveUsers', callback);
  }

   GetFinanceAndAccountUsers(): Observable<any> {   
    const url=this.url+`api/voucher/GetFinanceAndAccountUsers`;
        return this.http.get<any>(
           url
        );
     }
}
