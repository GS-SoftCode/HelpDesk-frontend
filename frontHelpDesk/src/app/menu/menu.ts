import {CoreMenu} from '@core/types'

export const menu: CoreMenu[] = [
    {
        id: 'home',
        title: 'Análisis general',
        translate: 'MENU.RIESGOS',
        type: 'section',
        icon: 'home',
        children: [
            {
                id: 'email',
                icon: 'menu',
                title: 'Dashboard',
                translate: '',
                type: 'item',
                url: 'home',
            }
        ]
    },
    {
        id: 'home',
        title: 'ADMINISTRACIÓN',
        translate: 'MENU.RIESGOS',
        type: 'section',
        icon: 'home',
        children: [
            {
                id: 'email',
                icon: 'menu',
                title: 'Tickets',
                translate: '',
                type: 'item',
                url: 'gestion-tickets/tickets',
            },
            // {
            //     id: 'email',
            //     icon: 'menu',
            //     title: 'BCE01',
            //     translate: '',
            //     type: 'item',
            //     url: 'gestion-bce/bce01',
            // },
            // {
            //     id: 'email',
            //     icon: 'menu',
            //     title: 'Socios',
            //     translate: '',
            //     type: 'item',
            //     url: 'gestion-bce/bce02',
            // }
        ]
    }
]

// export interface Tickets {
//     [key: string]: string | number;
//     id: number;
//     contacto: string;
//     asunto: string;
//     grupo: string;
//     agente: string;
//     prioridad: string;
//     estado: string;
//     empresa: string;
//     fechaCreacion: string;
// }

/**
 * PRIORIDAD
 * Prioridad Crítica: Este nivel se reserva para problemas extremadamente urgentes que afectan de manera significativa a la operación del negocio. Por ejemplo, un servidor crítico caído o una interrupción importante en un servicio clave.
 * Prioridad Alta: Se utiliza para problemas importantes que requieren una atención inmediata pero no tienen el mismo impacto que los problemas críticos. Por ejemplo, una función importante que no funciona correctamente.
 * Prioridad Media: Esta prioridad se asigna a problemas que son importantes pero no urgentes. Pueden esperar un poco antes de ser resueltos sin causar un gran impacto en la operación.
 * Prioridad Baja: Se utiliza para problemas menores o tareas que no son urgentes y pueden esperar a que se resuelvan.
 */

/**
 * ESTADOS
 * Abierto: El ticket se ha creado y está pendiente de ser asignado a un agente o de recibir una acción.
 * En progreso: Un agente o equipo está trabajando en la resolución del ticket. Este estado indica que se están tomando medidas activas para solucionar el problema.
 * En espera de cliente: Se ha realizado una acción por parte del equipo de soporte y se está esperando una respuesta o confirmación del cliente antes de continuar.
 * Cerrado: El ticket se ha resuelto con éxito y se considera finalizado. No se espera ninguna acción adicional del cliente o del equipo de soporte.
 */