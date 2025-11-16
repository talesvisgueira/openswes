Feature: Inclusão da organização sede.

    Scenario: Inclusão da primeira organização.
        Given que o administrador inicia a instalação do sistema
        When aparece a tela de cadastro da organização sede
        And são preenchidos os dados da organização
        And validados os dados obrigatórios
        Then será salvo os dados da organização sede do sistema

    