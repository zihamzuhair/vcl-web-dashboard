import { trigger, transition, style, query, animate, group } from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [
  transition('* <=> *', [
    query(':enter, :leave', [
      style({
        position: 'absolute',
        width: '100%',
        opacity: 0,
        transform: 'translateY(20px)'
      })
    ], { optional: true }),
    query(':enter', [
      animate('400ms ease-out', style({
        opacity: 1,
        transform: 'translateY(0)'
      }))
    ], { optional: true })
  ])
]);

export const fadeAnimation = trigger('fadeAnimation', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(20px)' }),
    animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
  ]),
  transition(':leave', [
    animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(-20px)' }))
  ])
]);

export const slideInAnimation = trigger('slideInAnimation', [
  transition(':enter', [
    style({ 
      opacity: 0, 
      transform: 'translateX(30px)' 
    }),
    animate('400ms cubic-bezier(0.4, 0, 0.2, 1)', 
      style({ 
        opacity: 1, 
        transform: 'translateX(0)' 
      })
    )
  ]),
  transition(':leave', [
    animate('300ms cubic-bezier(0.4, 0, 0.6, 1)', 
      style({ 
        opacity: 0, 
        transform: 'translateX(-30px)' 
      })
    )
  ])
]);

