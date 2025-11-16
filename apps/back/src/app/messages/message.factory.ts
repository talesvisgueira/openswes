import { NotificationDto, NotificationEnum as typeNotification } from "../dto/notification.dto";
import { Processo } from "../modulos/processo/entities/processo.entity";

export class MessageEmailFactory {

    public static create (id:string, system:string, type:typeNotification, email:string, processo:Processo ): NotificationDto {
        switch(type) {
            case typeNotification.CADASTRO: return new NotificationDto(id,system,type,email, this.getMessageCadastroProcesso(system,processo));
            default: throw Error("ATENÇÃO! O Tipo de notificação informado não existe");
        }
    }

    private static getMessageCadastroProcesso(system: string, processo:Processo): string {
        const msg = "<br>" +
                    "Sr(a). <br>" +
                    "O sistema '" + system + " realizou o cadastro do processo '" + processo.nome + "'. <br>" +
                    "<br>";
        return msg;
    }
}