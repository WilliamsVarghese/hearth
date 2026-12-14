"""Run the lightweight simulation without the Webots physics engine."""
import os,sys,time,argparse,subprocess
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent/'controllers'/'hearth'))
from gateway import Session,CONFIG

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--scenario',choices=CONFIG['scenarios'])
    parser.add_argument('--no-browser',action='store_true')
    parser.add_argument('--no-mqtt',action='store_true')
    parser.add_argument('--webots',type=Path,help='Path to the Webots executable')
    args=parser.parse_args()
    if args.no_browser: os.environ['HEARTH_BROWSER']='0'
    if args.no_mqtt: os.environ['HEARTH_MQTT']='off'
    app=Session('Python preview',args.scenario)
    link=None
    try:
        if args.webots:
            from link import PhysicsLink
            link=PhysicsLink()
            world=Path(__file__).resolve().parent/'worlds'/'Home.wbt'
            try:
                subprocess.Popen([str(args.webots),'--batch','--mode=realtime',
                                  '--minimize','--no-rendering','--stdout','--stderr',str(world)],
                                 env=link.environment())
            except OSError as exc:
                print('Webots unavailable, using preview:',exc)
        while True:
            start=time.monotonic()
            reset=app.inputs()
            physics=link is not None and link.step(app,reset)
            if not physics and not app.paused:
                for i in range(app.speed): app.brain.preview()
            app.publish()
            if not physics:
                time.sleep(max(.001,.032-time.monotonic()+start))
    except KeyboardInterrupt:
        pass
    finally:
        if link: link.close()
        app.close()

if __name__=='__main__': main()
